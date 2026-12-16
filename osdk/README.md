<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kizashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kizashi-v1`
- **Display Name**: Kizashi Sign-Sensing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kizashiSignSensingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kizashiSignSensingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ScanSession` (PK: `entityId`) — A consented, encrypted multimodal capture session initiated by a subject stepping into the kizashi sensing pod.
- `ModalityObservation` (PK: `entityId`) — A single encrypted observation emitted by one modality during a scan session, representing a non-diagnostic sign of physical burden.
- `AttributionReport` (PK: `entityId`) — A fused, probabilistic attribution report synthesizing multiple modality observations into a non-diagnostic early-sign awareness summary.
- `TriageReferral` (PK: `entityId`) — A non-diagnostic referral from kizashi to mitate (the diagnostic layer) when early signs warrant clinical attention.
- `WellbecomingTrajectory` (PK: `entityId`) — A self-referenced longitudinal trajectory tracking a subject's wellbecoming over time, updated by successive scan sessions.
- `ModalityCapability` (PK: `entityId`) — A registered hardware modality capability gated by verified hardware, medical-device boundaries, and licensed oversight.
