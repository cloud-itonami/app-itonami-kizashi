import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fuseAttributionReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributionSummary: {
      displayName: 'AttributionSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fusionConfidence: {
      displayName: 'FusionConfidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isNonDiagnostic: {
      displayName: 'IsNonDiagnostic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trajectoryId: {
      displayName: 'TrajectoryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Synthesizes multiple modality observations into a probabilistic non-diagnostic cause-contribution attribution with calibrated uncertainty.
   */
  export interface Params {
    readonly attributionSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fusionConfidence: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNonDiagnostic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly trajectoryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synthesizes multiple modality observations into a probabilistic non-diagnostic cause-contribution attribution with calibrated uncertainty.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fuseAttributionReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fuseAttributionReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synthesizes multiple modality observations into a probabilistic non-diagnostic cause-contribution attribution with calibrated uncertainty.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attributionSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fusionConfidence
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isNonDiagnostic]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [trajectoryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fuseAttributionReport extends ActionDefinition<fuseAttributionReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fuseAttributionReport';
    description: 'Synthesizes multiple modality observations into a probabilistic non-diagnostic cause-contribution attribution with calibrated uncertainty.';
    displayName: 'Fuse Attribution Report';
    modifiedEntities: {
      AttributionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fuseAttributionReport.ParamsDefinition;
    rid: 'ri.action.fuse-attribution-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fuse-attribution-report';

    signatures: fuseAttributionReport.Signatures;
  };
  apiName: 'fuseAttributionReport';
  type: 'action';
  unsanitizedApiName: 'fuse-attribution-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fuseAttributionReport: fuseAttributionReport = {
  apiName: 'fuseAttributionReport',
  type: 'action',
  unsanitizedApiName: 'fuse-attribution-report',
  osdkMetadata: $osdkMetadata,
};
