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
    isSelfReferenced: {
      displayName: 'IsSelfReferenced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationCount: {
      displayName: 'ObservationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trajectoryPhase: {
      displayName: 'TrajectoryPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trajectoryTimestamp: {
      displayName: 'TrajectoryTimestamp';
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
    wellbecomingIndex: {
      displayName: 'WellbecomingIndex';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Recalculates the composite wellbecoming index and advances the trajectory phase based on new attribution inputs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfReferenced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationCount: ActionParam.PrimitiveType<'integer'>;

    readonly trajectoryPhase: ActionParam.PrimitiveType<'string'>;

    readonly trajectoryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wellbecomingIndex?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the composite wellbecoming index and advances the trajectory phase based on new attribution inputs.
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
 * Recalculates the composite wellbecoming index and advances the trajectory phase based on new attribution inputs.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfReferenced]
 * @param {ActionParam.PrimitiveType<"integer">} observationCount
 * @param {ActionParam.PrimitiveType<"string">} trajectoryPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} trajectoryTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [wellbecomingIndex]
 */
export interface updateWellbecomingTrajectory extends ActionDefinition<updateWellbecomingTrajectory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWellbecomingTrajectory';
    description: 'Recalculates the composite wellbecoming index and advances the trajectory phase based on new attribution inputs.';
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
