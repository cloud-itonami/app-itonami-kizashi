import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AttributionReport } from './AttributionReport.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WellbecomingTrajectory {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSelfReferenced'
    | 'observationCount'
    | 'trajectoryPhase'
    | 'trajectoryTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'wellbecomingIndex';

  export interface Links {
    readonly attributionReport: $SingleLinkAccessor<AttributionReport>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSelfReferenced'
     */
    readonly isSelfReferenced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationCount'
     */
    readonly observationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrajectoryPhase'
     */
    readonly trajectoryPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrajectoryTimestamp'
     */
    readonly trajectoryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WellbecomingIndex'
     */
    readonly wellbecomingIndex: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WellbecomingTrajectory, WellbecomingTrajectory.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellbecomingTrajectory.Props = keyof WellbecomingTrajectory.Props,
  > = $Osdk.Instance<WellbecomingTrajectory, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellbecomingTrajectory.Props = keyof WellbecomingTrajectory.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WellbecomingTrajectory extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WellbecomingTrajectory';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WellbecomingTrajectory.ObjectSet;
    props: WellbecomingTrajectory.Props;
    linksType: WellbecomingTrajectory.Links;
    strictProps: WellbecomingTrajectory.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WellbecomingTrajectory';
    description: "A self-referenced longitudinal trajectory tracking a subject's wellbecoming over time, grounded in accumulated sign-sensing observations and attributions.";
    displayName: 'Wellbecoming Trajectory';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attributionReport: $ObjectMetadata.Link<AttributionReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSelfReferenced'
       */
      isSelfReferenced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationCount'
       */
      observationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrajectoryPhase'
       */
      trajectoryPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrajectoryTimestamp'
       */
      trajectoryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WellbecomingIndex'
       */
      wellbecomingIndex: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.WellbecomingTrajectory';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WellbecomingTrajectory = {
  type: 'object',
  apiName: 'WellbecomingTrajectory',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WellbecomingTrajectory',
  },
} satisfies WellbecomingTrajectory & { internalDoNotUseMetadata: { rid: string } } as WellbecomingTrajectory;
