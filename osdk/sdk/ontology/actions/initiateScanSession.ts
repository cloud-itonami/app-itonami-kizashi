import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateScanSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentGranted: {
      displayName: 'ConsentGranted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hardwareVerified: {
      displayName: 'HardwareVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionStatus: {
      displayName: 'SessionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionTimestamp: {
      displayName: 'SessionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    subjectAlias: {
      displayName: 'SubjectAlias';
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
   * Creates a new scan session after verifying subject consent and hardware gates, transitioning status to 'initiated'.
   */
  export interface Params {
    readonly consentGranted: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardwareVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly subjectAlias: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new scan session after verifying subject consent and hardware gates, transitioning status to 'initiated'.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateScanSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateScanSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new scan session after verifying subject consent and hardware gates, transitioning status to 'initiated'.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} consentGranted
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hardwareVerified]
 * @param {ActionParam.PrimitiveType<"string">} [sessionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} subjectAlias
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateScanSession extends ActionDefinition<initiateScanSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateScanSession';
    description: "Creates a new scan session after verifying subject consent and hardware gates, transitioning status to 'initiated'.";
    displayName: 'Initiate Scan Session';
    modifiedEntities: {
      ScanSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateScanSession.ParamsDefinition;
    rid: 'ri.action.initiate-scan-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-scan-session';

    signatures: initiateScanSession.Signatures;
  };
  apiName: 'initiateScanSession';
  type: 'action';
  unsanitizedApiName: 'initiate-scan-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateScanSession: initiateScanSession = {
  apiName: 'initiateScanSession',
  type: 'action',
  unsanitizedApiName: 'initiate-scan-session',
  osdkMetadata: $osdkMetadata,
};
