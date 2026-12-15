import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TankIntakeRecord } from './TankIntakeRecord.js';
import type { RegulatoryAssessment } from './RegulatoryAssessment.js';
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

export namespace TankGaugingMeasurement {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'gaugeType'
    | 'governanceStatus'
    | 'isCalibrated'
    | 'measuredLevelMm'
    | 'measuredVolumeLiters'
    | 'measurementTimestamp'
    | 'tankId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessment: $SingleLinkAccessor<RegulatoryAssessment>;
    readonly intakeRecord: $SingleLinkAccessor<TankIntakeRecord>;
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
     *   display name: 'GaugeType'
     */
    readonly gaugeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCalibrated'
     */
    readonly isCalibrated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredLevelMm'
     */
    readonly measuredLevelMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredVolumeLiters'
     */
    readonly measuredVolumeLiters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementTimestamp'
     */
    readonly measurementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TankId'
     */
    readonly tankId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TankGaugingMeasurement, TankGaugingMeasurement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TankGaugingMeasurement.Props = keyof TankGaugingMeasurement.Props,
  > = $Osdk.Instance<TankGaugingMeasurement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TankGaugingMeasurement.Props = keyof TankGaugingMeasurement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TankGaugingMeasurement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TankGaugingMeasurement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TankGaugingMeasurement.ObjectSet;
    props: TankGaugingMeasurement.Props;
    linksType: TankGaugingMeasurement.Links;
    strictProps: TankGaugingMeasurement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TankGaugingMeasurement';
    description: 'A measurement record from tank gauging systems used for inventory reconciliation and overfill prevention.';
    displayName: 'Tank Gauging Measurement';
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
      assessment: $ObjectMetadata.Link<RegulatoryAssessment, false>;
      intakeRecord: $ObjectMetadata.Link<TankIntakeRecord, false>;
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
       *   display name: 'GaugeType'
       */
      gaugeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCalibrated'
       */
      isCalibrated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredLevelMm'
       */
      measuredLevelMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredVolumeLiters'
       */
      measuredVolumeLiters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementTimestamp'
       */
      measurementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TankId'
       */
      tankId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.TankGaugingMeasurement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TankGaugingMeasurement = {
  type: 'object',
  apiName: 'TankGaugingMeasurement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TankGaugingMeasurement',
  },
} satisfies TankGaugingMeasurement & { internalDoNotUseMetadata: { rid: string } } as TankGaugingMeasurement;
