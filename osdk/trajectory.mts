/**
 * Self-referenced trajectory (AWAI-380). Compares a person's recent window with that
 * person's own earlier window; there is no input for anyone else's values.
 *
 * Definition: contract v0 of kotoba-lang/kotoba lib/kotoba.openWellbecoming/contract.edn
 * (ADR-2611071400, accepted). The constants are provisional and versioned there.
 *
 * R0 only. The R1 gate (Council Lv6+, modality attestation, SaMD boundary review) is a human
 * decision, so any input not marked synthetic is refused. Non-diagnostic: a direction is not a
 * finding about health.
 */
export const TRAJECTORY_CONTRACT = Object.freeze({
  version: "v0",
  source: "kotoba-lang/kotoba lib/kotoba.openWellbecoming/contract.edn",
  currentDays: 14,
  baselineDays: 90,
  minCurrentSamples: 5,
  minBaselineSamples: 20,
  madScale: 1.4826,
  denominatorFloor: 0.05,
  deadBand: 0.5,
  minValidDimensions: 2,
  confirmWindows: Object.freeze({ worsening: 1, improving: 2, stable: 2, mixed: 2 }),
});

export const DIMENSIONS = ["body", "affect", "relation", "agency", "rest"] as const;
export type Dimension = (typeof DIMENSIONS)[number];
export type Direction = "improving" | "stable" | "worsening" | "mixed" | "insufficient-history";
/** `day` counts from any fixed origin; a higher `value` in 0..1 is better. */
export type Observation = { dimension: Dimension; day: number; value: number };
export type TrajectoryInput = { origin: "synthetic"; endDay: number; own: readonly Observation[] };
export type DimensionDelta = { dimension: Dimension; delta: number; current: number; baseline: number };
/** Everything here stays inside the encrypted payload on the person's device. */
export type WindowResult = { contract: "v0"; endDay: number; direction: Direction; deltas: DimensionDelta[] };

const INPUT_KEYS = ["endDay", "origin", "own"];
const OBSERVATION_KEYS = ["day", "dimension", "value"];
const only = (value: object, keys: readonly string[], where: string): void => {
  // A closed list: a population, cohort, peer, norm or percentile field has no way in (G8).
  const extra = Object.keys(value).filter((key) => !keys.includes(key));
  if (extra.length > 0) throw new Error(`${where}: field not allowed: ${extra.sort().join(", ")}`);
};

const median = (values: readonly number[]): number => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
};

/** One window: per-dimension robust z against the person's own baseline, then one direction. */
export function evaluateWindow(input: TrajectoryInput): WindowResult {
  only(input, INPUT_KEYS, "input");
  if (input.origin !== "synthetic") throw new Error("R1 gate closed: only synthetic observations are accepted");
  if (!Number.isInteger(input.endDay)) throw new Error("endDay must be an integer");
  const c = TRAJECTORY_CONTRACT;
  for (const o of input.own) {
    only(o, OBSERVATION_KEYS, "observation");
    if (!DIMENSIONS.includes(o.dimension)) throw new Error("unknown dimension");
    if (!Number.isInteger(o.day)) throw new Error("day must be an integer");
    if (!(o.value >= 0 && o.value <= 1)) throw new Error("value must be in 0..1");
  }
  const currentFrom = input.endDay - c.currentDays + 1;
  const baselineFrom = currentFrom - c.baselineDays;
  const deltas: DimensionDelta[] = [];
  for (const dimension of DIMENSIONS) {
    const mine = input.own.filter((o) => o.dimension === dimension);
    const current = mine.filter((o) => o.day >= currentFrom && o.day <= input.endDay).map((o) => o.value);
    const baseline = mine.filter((o) => o.day >= baselineFrom && o.day < currentFrom).map((o) => o.value);
    if (current.length < c.minCurrentSamples || baseline.length < c.minBaselineSamples) continue;
    const centre = median(baseline);
    const mad = median(baseline.map((v) => Math.abs(v - centre)));
    const delta = (median(current) - centre) / Math.max(c.madScale * mad, c.denominatorFloor);
    deltas.push({ dimension, delta, current: current.length, baseline: baseline.length });
  }
  return { contract: "v0", endDay: input.endDay, direction: directionOf(deltas.map((d) => d.delta)), deltas };
}

export function directionOf(deltas: readonly number[]): Direction {
  const { deadBand, minValidDimensions } = TRAJECTORY_CONTRACT;
  if (deltas.length < minValidDimensions) return "insufficient-history";
  const up = deltas.some((d) => d >= deadBand);
  const down = deltas.some((d) => d <= -deadBand);
  return up && down ? "mixed" : down ? "worsening" : up ? "improving" : "stable";
}

/**
 * The direction to report from consecutive windows, oldest first. Worsening counts at once; the
 * others need two windows in a row. Until one is confirmed the earlier confirmed one stands.
 * A window without enough history confirms nothing and breaks a run.
 */
export function confirmedDirection(windows: readonly WindowResult[]): Direction {
  let confirmed: Direction = "insufficient-history";
  let run = 0;
  let previous: Direction | null = null;
  let lastEnd = -Infinity;
  for (const { direction, endDay } of windows) {
    if (endDay <= lastEnd) throw new Error("windows must be in time order");
    lastEnd = endDay;
    run = direction === previous ? run + 1 : 1;
    previous = direction;
    if (direction !== "insufficient-history" && run >= TRAJECTORY_CONTRACT.confirmWindows[direction]) confirmed = direction;
  }
  return confirmed;
}

export type TrajectoryRecord = {
  createdAt: string;
  memberPseudonymDid: string;
  baselineScanSessionCid: string;
  currentScanSessionCid: string;
  encryptedPayloadCid: string;
  trajectoryDirection: Direction;
};
const RECORD_KEYS = [
  "baselineScanSessionCid", "createdAt", "currentScanSessionCid", "encryptedPayloadCid", "memberPseudonymDid", "trajectoryDirection",
];

/** The record that may leave the device: the direction and references, never a number (G2, G8). */
export function trajectoryRecord(fields: TrajectoryRecord): TrajectoryRecord {
  only(fields, RECORD_KEYS, "record");
  for (const key of RECORD_KEYS) {
    const value = fields[key as keyof TrajectoryRecord];
    if (typeof value !== "string" || value === "") throw new Error(`record: ${key} is required`);
  }
  if (!/^b[a-z2-7]{20,}$/.test(fields.encryptedPayloadCid)) throw new Error("record: encryptedPayloadCid must be a CID");
  if (!["improving", "stable", "worsening", "mixed", "insufficient-history"].includes(fields.trajectoryDirection)) {
    throw new Error("record: unknown trajectoryDirection");
  }
  return { ...fields };
}
