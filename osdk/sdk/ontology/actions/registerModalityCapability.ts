import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerModalityCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceTier: {
      displayName: 'GovernanceTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hardwareVerified: {
      displayName: 'HardwareVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isLiveEnabled: {
      displayName: 'IsLiveEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modalityName: {
      displayName: 'ModalityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new sensing modality with hardware verification and governance tier assignment within the kizashi substrate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceTier: ActionParam.PrimitiveType<'string'>;

    readonly hardwareVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly isLiveEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modalityName: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new sensing modality with hardware verification and governance tier assignment within the kizashi substrate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerModalityCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerModalityCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new sensing modality with hardware verification and governance tier assignment within the kizashi substrate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceTier
 * @param {ActionParam.PrimitiveType<"boolean">} hardwareVerified
 * @param {ActionParam.PrimitiveType<"boolean">} [isLiveEnabled]
 * @param {ActionParam.PrimitiveType<"string">} modalityName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerModalityCapability extends ActionDefinition<registerModalityCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerModalityCapability';
    description: 'Registers a new sensing modality with hardware verification and governance tier assignment within the kizashi substrate.';
    displayName: 'Register Modality Capability';
    modifiedEntities: {
      ModalityCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: registerModalityCapability.ParamsDefinition;
    rid: 'ri.action.register-modality-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-modality-capability';

    signatures: registerModalityCapability.Signatures;
  };
  apiName: 'registerModalityCapability';
  type: 'action';
  unsanitizedApiName: 'register-modality-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerModalityCapability: registerModalityCapability = {
  apiName: 'registerModalityCapability',
  type: 'action',
  unsanitizedApiName: 'register-modality-capability',
  osdkMetadata: $osdkMetadata,
};
