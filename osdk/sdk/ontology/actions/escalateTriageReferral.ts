import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateTriageReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clinicianOversightRequired: {
      displayName: 'ClinicianOversightRequired';
      multiplicity: false;
      nullable: true;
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
    referralReason: {
      displayName: 'ReferralReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    referralTimestamp: {
      displayName: 'ReferralTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralUrgency: {
      displayName: 'ReferralUrgency';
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
   * Emits a non-diagnostic triage referral when fused observations exceed sign-sensing thresholds, routing to licensed-clinician oversight.
   */
  export interface Params {
    readonly clinicianOversightRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly referralReason: ActionParam.PrimitiveType<'string'>;

    readonly referralStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly referralTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralUrgency: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a non-diagnostic triage referral when fused observations exceed sign-sensing thresholds, routing to licensed-clinician oversight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateTriageReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateTriageReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a non-diagnostic triage referral when fused observations exceed sign-sensing thresholds, routing to licensed-clinician oversight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [clinicianOversightRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} referralReason
 * @param {ActionParam.PrimitiveType<"string">} [referralStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} referralTimestamp
 * @param {ActionParam.PrimitiveType<"string">} referralUrgency
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateTriageReferral extends ActionDefinition<escalateTriageReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateTriageReferral';
    description: 'Emits a non-diagnostic triage referral when fused observations exceed sign-sensing thresholds, routing to licensed-clinician oversight.';
    displayName: 'Escalate Triage Referral';
    modifiedEntities: {
      TriageReferral: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateTriageReferral.ParamsDefinition;
    rid: 'ri.action.escalate-triage-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-triage-referral';

    signatures: escalateTriageReferral.Signatures;
  };
  apiName: 'escalateTriageReferral';
  type: 'action';
  unsanitizedApiName: 'escalate-triage-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateTriageReferral: escalateTriageReferral = {
  apiName: 'escalateTriageReferral',
  type: 'action',
  unsanitizedApiName: 'escalate-triage-referral',
  osdkMetadata: $osdkMetadata,
};
