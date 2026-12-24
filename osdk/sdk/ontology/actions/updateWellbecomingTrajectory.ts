import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateWellbecomingTrajectory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isStable: {
      displayName: 'IsStable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionCount: {
      displayName: 'SessionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    subjectAlias: {
      displayName: 'SubjectAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trajectoryDirection: {
      displayName: 'TrajectoryDirection';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trajectoryStart: {
      displayName: 'TrajectoryStart';
      multiplicity: false;
      nullable: false;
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
   * Updates a subject's longitudinal wellbecoming trajectory with results from a completed scan session.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly subjectAlias: ActionParam.PrimitiveType<'string'>;

    readonly trajectoryDirection?: ActionParam.PrimitiveType<'string'> | null;

    readonly trajectoryStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a subject's longitudinal wellbecoming trajectory with results from a completed scan session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateWellbecomingTrajectory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateWellbecomingTrajectory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a subject's longitudinal wellbecoming trajectory with results from a completed scan session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStable]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdated
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [sessionCount]
 * @param {ActionParam.PrimitiveType<"string">} subjectAlias
 * @param {ActionParam.PrimitiveType<"string">} [trajectoryDirection]
 * @param {ActionParam.PrimitiveType<"timestamp">} trajectoryStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateWellbecomingTrajectory extends ActionDefinition<updateWellbecomingTrajectory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWellbecomingTrajectory';
    description: "Updates a subject's longitudinal wellbecoming trajectory with results from a completed scan session.";
    displayName: 'Update Wellbecoming Trajectory';
    modifiedEntities: {
      WellbecomingTrajectory: {
        created: true;
        modified: false;
      };
    };
    parameters: updateWellbecomingTrajectory.ParamsDefinition;
    rid: 'ri.action.update-wellbecoming-trajectory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-wellbecoming-trajectory';

    signatures: updateWellbecomingTrajectory.Signatures;
  };
  apiName: 'updateWellbecomingTrajectory';
  type: 'action';
  unsanitizedApiName: 'update-wellbecoming-trajectory';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateWellbecomingTrajectory: updateWellbecomingTrajectory = {
  apiName: 'updateWellbecomingTrajectory',
  type: 'action',
  unsanitizedApiName: 'update-wellbecoming-trajectory',
  osdkMetadata: $osdkMetadata,
};
