import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitModalityObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    encryptedPayload: {
      displayName: 'EncryptedPayload';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modalityId: {
      displayName: 'ModalityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationTimestamp: {
      displayName: 'ObservationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    signCategory: {
      displayName: 'SignCategory';
      multiplicity: false;
      nullable: false;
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
   * Records a new encrypted, non-diagnostic observation from a verified modality into an active scan session.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedPayload?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly modalityId: ActionParam.PrimitiveType<'string'>;

    readonly observationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly signCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new encrypted, non-diagnostic observation from a verified modality into an active scan session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitModalityObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitModalityObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new encrypted, non-diagnostic observation from a verified modality into an active scan session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [encryptedPayload]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} modalityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [observationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} signCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitModalityObservation extends ActionDefinition<emitModalityObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitModalityObservation';
    description: 'Records a new encrypted, non-diagnostic observation from a verified modality into an active scan session.';
    displayName: 'Emit Modality Observation';
    modifiedEntities: {
      ModalityObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: emitModalityObservation.ParamsDefinition;
    rid: 'ri.action.emit-modality-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-modality-observation';

    signatures: emitModalityObservation.Signatures;
  };
  apiName: 'emitModalityObservation';
  type: 'action';
  unsanitizedApiName: 'emit-modality-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitModalityObservation: emitModalityObservation = {
  apiName: 'emitModalityObservation',
  type: 'action',
  unsanitizedApiName: 'emit-modality-observation',
  osdkMetadata: $osdkMetadata,
};
