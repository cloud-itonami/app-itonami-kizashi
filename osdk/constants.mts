export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kizashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kizashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kizashisignsensing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKizashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kizashi Sign-Sensing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-invasive multimodal body-scan substrate ontology capturing sign-sensing observations, modality capabilities, attribution reports, triage referrals, and wellbecoming trajectories within the Tamaki" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kizashi-sign-sensing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScanSession": "entityId",
  "ModalityObservation": "entityId",
  "AttributionReport": "entityId",
  "TriageReferral": "entityId",
  "WellbecomingTrajectory": "entityId",
  "ModalityCapability": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-scan-session": {
    "objectType": "ScanSession",
    "primaryKey": "entityId"
  },
  "emit-modality-observation": {
    "objectType": "ModalityObservation",
    "primaryKey": "entityId"
  },
  "fuse-attribution-report": {
    "objectType": "AttributionReport",
    "primaryKey": "entityId"
  },
  "escalate-triage-referral": {
    "objectType": "TriageReferral",
    "primaryKey": "entityId"
  },
  "update-wellbecoming-trajectory": {
    "objectType": "WellbecomingTrajectory",
    "primaryKey": "entityId"
  },
  "register-modality-capability": {
    "objectType": "ModalityCapability",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
