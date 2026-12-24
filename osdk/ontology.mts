import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScanSession = defineObject({
  apiName: "ScanSession",
  displayName: "Scan Session",
  pluralDisplayName: "Scan Sessions",
  description: "A consented, encrypted multimodal capture session initiated by a subject stepping into the kizashi sensing pod.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStart: ts(),
    sessionEnd: ts(),
    consentGranted: bool(),
    hardwareVerified: bool(),
    modalityCount: int(),
    fusionConfidence: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModalityObservation = defineObject({
  apiName: "ModalityObservation",
  displayName: "Modality Observation",
  pluralDisplayName: "Modality Observations",
  description: "A single encrypted observation emitted by one modality during a scan session, representing a non-diagnostic sign of physical burden.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observedAt: ts(),
    modalityType: str(),
    signCategory: str(),
    signalAmplitude: dbl(),
    encryptedPayload: str(),
    isAnomalous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributionReport = defineObject({
  apiName: "AttributionReport",
  displayName: "Attribution Report",
  pluralDisplayName: "Attribution Reports",
  description: "A fused, probabilistic attribution report synthesizing multiple modality observations into a non-diagnostic early-sign awareness summary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generatedAt: ts(),
    fusionModelVersion: str(),
    overallConfidence: dbl(),
    signSummary: str(),
    requiresTriage: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageReferral = defineObject({
  apiName: "TriageReferral",
  displayName: "Triage Referral",
  pluralDisplayName: "Triage Referrals",
  description: "A non-diagnostic referral from kizashi to mitate (the diagnostic layer) when early signs warrant clinical attention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referredAt: ts(),
    referralUrgency: str(),
    referralReason: str(),
    acknowledgedByMitate: bool(),
    councilOversightRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingTrajectory = defineObject({
  apiName: "WellbecomingTrajectory",
  displayName: "Wellbecoming Trajectory",
  pluralDisplayName: "Wellbecoming Trajectorys",
  description: "A self-referenced longitudinal trajectory tracking a subject's wellbecoming over time, updated by successive scan sessions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectAlias: str(),
    trajectoryStart: ts(),
    lastUpdated: ts(),
    trajectoryDirection: str(),
    sessionCount: int(),
    isStable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModalityCapability = defineObject({
  apiName: "ModalityCapability",
  displayName: "Modality Capability",
  pluralDisplayName: "Modality Capabilitys",
  description: "A registered hardware modality capability gated by verified hardware, medical-device boundaries, and licensed oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    registeredAt: ts(),
    hardwareCertified: bool(),
    deviceBoundaryCompliant: bool(),
    licensedOversightActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkAttributionSourceObservations = defineLink({
  apiName: "attributionSourceObservations",
  one: {
    object: objAttributionReport,
    metadata: {
      apiName: "sourceObservations",
      displayName: "sourceObservations",
      pluralDisplayName: "sourceObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModalityObservation,
    metadata: {
      apiName: "attributionReport",
      displayName: "attributionReport",
      pluralDisplayName: "attributionReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttributionTriageReferral = defineLink({
  apiName: "attributionTriageReferral",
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

export const linkWellbecomingSessionHistory = defineLink({
  apiName: "wellbecomingSessionHistory",
  one: {
    object: objWellbecomingTrajectory,
    metadata: {
      apiName: "sessionHistory",
      displayName: "sessionHistory",
      pluralDisplayName: "sessionHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanSession,
    metadata: {
      apiName: "wellbecomingTrajectory",
      displayName: "wellbecomingTrajectory",
      pluralDisplayName: "wellbecomingTrajectory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModalityCapabilitySessionCoverage = defineLink({
  apiName: "modalityCapabilitySessionCoverage",
  one: {
    object: objModalityCapability,
    metadata: {
      apiName: "coveredSessions",
      displayName: "coveredSessions",
      pluralDisplayName: "coveredSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanSession,
    metadata: {
      apiName: "modalityCapability",
      displayName: "modalityCapability",
      pluralDisplayName: "modalityCapability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kizashiSignSensingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kizashiSignSensingGovernedRecords",
      displayName: "kizashiSignSensingGovernedRecords",
      pluralDisplayName: "kizashiSignSensingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanSession,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kizashiSignSensingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kizashiSignSensingDomainItems",
      displayName: "kizashiSignSensingDomainItems",
      pluralDisplayName: "kizashiSignSensingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateScanSession = defineCreateObjectAction({
  objectType: objScanSession,
  apiName: "initiate-scan-session",
  displayName: "Initiate Scan Session",
  description: "Creates a new scan session after verifying subject consent and hardware integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStart: reqTs(),
    sessionEnd: reqTs(),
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
  description: "Records an encrypted observation from an active modality during a scan session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observedAt: reqTs(),
    modalityType: reqStr(),
    signCategory: reqStr(),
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
  description: "Synthesizes multiple modality observations into a probabilistic non-diagnostic attribution report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    generatedAt: reqTs(),
    fusionModelVersion: reqStr(),
    overallConfidence: reqDbl(),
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
  description: "Issues a non-diagnostic triage referral to the mitate diagnostic layer when early signs warrant attention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referredAt: reqTs(),
    referralUrgency: reqStr(),
    referralReason: reqStr(),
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
  description: "Registers a new hardware modality capability after passing certification and boundary compliance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    registeredAt: reqTs(),
    hardwareCertified: reqBool(),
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
  description: "Updates a subject's longitudinal wellbecoming trajectory with results from a completed scan session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectAlias: reqStr(),
    trajectoryStart: reqTs(),
    lastUpdated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
