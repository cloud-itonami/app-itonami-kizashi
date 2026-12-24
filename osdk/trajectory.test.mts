import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  confirmedDirection, directionOf, evaluateWindow, TRAJECTORY_CONTRACT, trajectoryRecord,
  type Dimension, type Direction, type Observation, type TrajectoryInput, type WindowResult,
} from "./trajectory.mts";

const root = join(import.meta.dirname, "..");
const END = 200;
// Synthetic: a fixed wave around 0.5 for the 90 baseline days, then a shifted level for 14 days.
const series = (dimension: Dimension, shift: number, step = 1): Observation[] => {
  const out: Observation[] = [];
  for (let day = END - 103; day <= END; day += step) {
    const wave = [0, 0.04, -0.04, 0.02, -0.02][day % 5]!;
    out.push({ dimension, day, value: 0.5 + wave + (day > END - 14 ? shift : 0) });
  }
  return out;
};
const window = (own: Observation[]): WindowResult => evaluateWindow({ origin: "synthetic", endDay: END, own });

test("the direction is reproducible and does not depend on input order", () => {
  const own = [...series("affect", 0.2), ...series("rest", 0)];
  const first = window(own);
  assert.equal(first.direction, "improving");
  assert.deepEqual(window([...own].reverse()), first);
  assert.deepEqual(window(own), first);
});

test("each direction from the person's own history", () => {
  const cases: [number, number, Direction][] = [
    [0.2, 0, "improving"], [0, 0, "stable"], [-0.2, 0, "worsening"], [-0.2, 0.2, "mixed"],
  ];
  for (const [a, b, expected] of cases) assert.equal(window([...series("affect", a), ...series("rest", b)]).direction, expected);
});

test("the delta follows the contract formula, with its floor", () => {
  const flat = (dimension: Dimension): Observation[] => series(dimension, 0).map((o) => ({ ...o, value: o.day > END - 14 ? 0.6 : 0.5 }));
  const { deltas } = window([...flat("affect"), ...flat("rest")]);
  assert.ok(Math.abs(deltas[0]!.delta - 0.1 / 0.05) < 1e-9);
  // D4: the threshold itself counts, and one worse dimension is never averaged away.
  assert.equal(directionOf([0.49, -0.49]), "stable");
  assert.equal(directionOf([0.5, 0]), "improving");
  assert.equal(directionOf([-0.5, 0]), "worsening");
  assert.equal(directionOf([3, 3, 3, -0.5]), "mixed");
});

test("too little history is not a direction", () => {
  assert.equal(window(series("affect", 0.2)).direction, "insufficient-history");
  assert.equal(window([...series("affect", 0.2, 5), ...series("rest", 0, 5)]).direction, "insufficient-history");
  assert.equal(window([]).direction, "insufficient-history");
});

test("worsening is reported at once, the others after two windows", () => {
  const w = (...directions: Direction[]): WindowResult[] =>
    directions.map((direction, i) => ({ contract: "v0", endDay: i * 14, direction, deltas: [] }));
  assert.equal(confirmedDirection(w("improving")), "insufficient-history");
  assert.equal(confirmedDirection(w("improving", "improving")), "improving");
  assert.equal(confirmedDirection(w("improving", "improving", "worsening")), "worsening");
  assert.equal(confirmedDirection(w("worsening", "stable")), "worsening");
  assert.equal(confirmedDirection(w("stable", "insufficient-history", "stable")), "insufficient-history");
  assert.throws(() => confirmedDirection(w("stable", "stable").reverse()), /time order/);
});

test("G8: a comparison with other people has no way in", () => {
  const input: TrajectoryInput = { origin: "synthetic", endDay: END, own: series("affect", 0) };
  for (const key of ["population", "population-mean", "cohort", "peer-baseline", "norm", "percentile", "rank", "baseline"]) {
    assert.throws(() => evaluateWindow({ ...input, [key]: [0.5] } as TrajectoryInput), /field not allowed/, key);
    const own = [{ dimension: "affect", day: 1, value: 0.5, [key]: 0.5 }] as unknown as Observation[];
    assert.throws(() => evaluateWindow({ ...input, own }), /field not allowed/, key);
  }
});

test("the R1 gate stays closed to anything not synthetic", () => {
  for (const origin of ["scan", "self-report", "", undefined]) {
    assert.throws(() => evaluateWindow({ origin, endDay: END, own: [] } as unknown as TrajectoryInput), /R1 gate closed/);
  }
});

const cid = "bafyreiaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const record = {
  createdAt: "2026-12-25T00:00:00Z", memberPseudonymDid: "did:example:synthetic", baselineScanSessionCid: cid,
  currentScanSessionCid: cid, encryptedPayloadCid: cid, trajectoryDirection: "stable" as Direction,
};

test("G2: the record needs the encrypted payload and carries no number", () => {
  assert.deepEqual(trajectoryRecord(record), record);
  const { encryptedPayloadCid: _removed, ...plain } = record;
  assert.throws(() => trajectoryRecord(plain as typeof record), /encryptedPayloadCid is required/);
  assert.throws(() => trajectoryRecord({ ...record, encryptedPayloadCid: "{\"delta\":1}" }), /must be a CID/);
  for (const key of ["deltas", "trajectoryScore", "localIndex", "percentile"]) {
    assert.throws(() => trajectoryRecord({ ...record, [key]: 1 } as typeof record), /field not allowed/, key);
  }
});

test("the record matches the lexicon, and the ontology has no score", () => {
  const lexicon = JSON.parse(readFileSync(join(root, "wire/contracts/lexicons/wellbecomingTrajectory.json"), "utf8"));
  const { required, properties } = lexicon.defs.main.record;
  for (const key of required) assert.ok(key in record, key);
  for (const key of Object.keys(record)) assert.ok(key in properties, key);
  assert.ok(properties.trajectoryDirection.knownValues.includes("insufficient-history"));
  const ontology = readFileSync(join(import.meta.dirname, "ontology.mts"), "utf8");
  assert.doesNotMatch(ontology, /trajectoryScore|percentile|healthScore|population[A-Z]/);
});

test("G14: the engine calls no model and no network", () => {
  const source = readFileSync(join(import.meta.dirname, "trajectory.mts"), "utf8");
  assert.doesNotMatch(source, /\bimport\b|\bfetch\b|https?:|process\.|Date\.now|Math\.random/);
  assert.equal(TRAJECTORY_CONTRACT.version, "v0");
});
