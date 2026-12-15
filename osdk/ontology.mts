import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kizashi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScanSession = defineObject({
  apiName: "ScanSession",
  displayName: "Scan Session",
  pluralDisplayName: "Scan Sessions",
  description: "A single non-invasive multimodal capture session performed by a subject stepping into the kizashi sensing pod, gated by verified hardware and consent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTimestamp: ts(),
    subjectAlias: str(),
    consentGranted: bool(),
    hardwareVerified: bool(),
    sessionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModalityObservation = defineObject({
  apiName: "ModalityObservation",
  displayName: "Modality Observation",
  pluralDisplayName: "Modality Observations",
  description: "A single encrypted, non-diagnostic observation emitted by one modality during a scan session, representing a sign (兆候) of physical burden.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modalityId: str(),
    signCategory: str(),
    confidenceScore: dbl(),
    observationTimestamp: ts(),
    encryptedPayload: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributionReport = defineObject({
  apiName: "AttributionReport",
  displayName: "Attribution Report",
  pluralDisplayName: "Attribution Reports",
  description: "A fused, probabilistic non-diagnostic cause-contribution attribution report synthesizing multiple modality observations into a self-referenced wellbecoming trajectory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTimestamp: ts(),
    fusionConfidence: dbl(),
    attributionSummary: str(),
    isNonDiagnostic: bool(),
    trajectoryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageReferral = defineObject({
  apiName: "TriageReferral",
  displayName: "Triage Referral",
  pluralDisplayName: "Triage Referrals",
  description: "A non-diagnostic triage suggestion emitted when sign-sensing observations exceed thresholds, routing to a licensed clinician for further evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralTimestamp: ts(),
    referralUrgency: str(),
    referralReason: str(),
    clinicianOversightRequired: bool(),
    referralStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingTrajectory = defineObject({
  apiName: "WellbecomingTrajectory",
  displayName: "Wellbecoming Trajectory",
  pluralDisplayName: "Wellbecoming Trajectorys",
  description: "A self-referenced longitudinal trajectory tracking a subject's wellbecoming over time, grounded in accumulated sign-sensing observations and attributions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trajectoryTimestamp: ts(),
    trajectoryPhase: str(),
    observationCount: int(),
    wellbecomingIndex: dbl(),
    isSelfReferenced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModalityCapability = defineObject({
  apiName: "ModalityCapability",
  displayName: "Modality Capability",
  pluralDisplayName: "Modality Capabilitys",
  description: "A registered sensing modality with its hardware verification status, governance gates, and capability boundaries within the kizashi substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modalityName: str(),
    hardwareVerified: bool(),
    governanceTier: str(),
    isLiveEnabled: bool(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScanSessionObservations = defineLink({
  apiName: "scanSessionObservations",
  one: {
    object: objScanSession,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModalityObservation,
    metadata: {
      apiName: "scanSession",
      displayName: "scanSession",
      pluralDisplayName: "scanSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationAttribution = defineLink({
  apiName: "observationAttribution",
  one: {
    object: objModalityObservation,
    metadata: {
      apiName: "attributionReports",
      displayName: "attributionReports",
      pluralDisplayName: "attributionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionReport,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttributionTriage = defineLink({
  apiName: "attributionTriage",
  one: {
    object: objAttributionReport,
    metadata: {
      apiName: "triageReferrals",
      displayName: "triageReferrals",
      pluralDisplayName: "triageReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageReferral,
    metadata: {
      apiName: "attributionReport",
      displayName: "attributionReport",
      pluralDisplayName: "attributionReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttributionTrajectory = defineLink({
  apiName: "attributionTrajectory",
  one: {
    object: objAttributionReport,
    metadata: {
      apiName: "trajectories",
      displayName: "trajectories",
      pluralDisplayName: "trajectories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellbecomingTrajectory,
    metadata: {
      apiName: "attributionReport",
      displayName: "attributionReport",
      pluralDisplayName: "attributionReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModalityObservationSource = defineLink({
  apiName: "modalityObservationSource",
  one: {
    object: objModalityCapability,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModalityObservation,
    metadata: {
      apiName: "modalityCapability",
      displayName: "modalityCapability",
      pluralDisplayName: "modalityCapability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateScanSession = defineCreateObjectAction({
  objectType: objScanSession,
  apiName: "initiate-scan-session",
  displayName: "Initiate Scan Session",
  description: "Creates a new scan session after verifying subject consent and hardware gates, transitioning status to 'initiated'.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTimestamp: reqTs(),
    subjectAlias: reqStr(),
    consentGranted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitModalityObservation = defineCreateObjectAction({
  objectType: objModalityObservation,
  apiName: "emit-modality-observation",
  displayName: "Emit Modality Observation",
  description: "Records a new encrypted, non-diagnostic observation from a verified modality into an active scan session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modalityId: reqStr(),
    signCategory: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFuseAttributionReport = defineCreateObjectAction({
  objectType: objAttributionReport,
  apiName: "fuse-attribution-report",
  displayName: "Fuse Attribution Report",
  description: "Synthesizes multiple modality observations into a probabilistic non-diagnostic cause-contribution attribution with calibrated uncertainty.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTimestamp: reqTs(),
    fusionConfidence: reqDbl(),
    attributionSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateTriageReferral = defineCreateObjectAction({
  objectType: objTriageReferral,
  apiName: "escalate-triage-referral",
  displayName: "Escalate Triage Referral",
  description: "Emits a non-diagnostic triage referral when fused observations exceed sign-sensing thresholds, routing to licensed-clinician oversight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralTimestamp: reqTs(),
    referralUrgency: reqStr(),
    referralReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateWellbecomingTrajectory = defineCreateObjectAction({
  objectType: objWellbecomingTrajectory,
  apiName: "update-wellbecoming-trajectory",
  displayName: "Update Wellbecoming Trajectory",
  description: "Recalculates the composite wellbecoming index and advances the trajectory phase based on new attribution inputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trajectoryTimestamp: reqTs(),
    trajectoryPhase: reqStr(),
    observationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterModalityCapability = defineCreateObjectAction({
  objectType: objModalityCapability,
  apiName: "register-modality-capability",
  displayName: "Register Modality Capability",
  description: "Registers a new sensing modality with hardware verification and governance tier assignment within the kizashi substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modalityName: reqStr(),
    hardwareVerified: reqBool(),
    governanceTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
