import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTankGauging {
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
    gaugeType: {
      displayName: 'GaugeType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredLevelMm: {
      displayName: 'MeasuredLevelMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measuredVolumeLiters: {
      displayName: 'MeasuredVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tankId: {
      displayName: 'TankId';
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
   * Record a tank gauging measurement for inventory reconciliation and overfill prevention monitoring.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gaugeType?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredLevelMm: ActionParam.PrimitiveType<'double'>;

    readonly measuredVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly measurementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tankId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a tank gauging measurement for inventory reconciliation and overfill prevention monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTankGauging.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTankGauging.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a tank gauging measurement for inventory reconciliation and overfill prevention monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gaugeType]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"double">} measuredLevelMm
 * @param {ActionParam.PrimitiveType<"double">} measuredVolumeLiters
 * @param {ActionParam.PrimitiveType<"timestamp">} [measurementTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} tankId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTankGauging extends ActionDefinition<recordTankGauging.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTankGauging';
    description: 'Record a tank gauging measurement for inventory reconciliation and overfill prevention monitoring.';
    displayName: 'Record Tank Gauging';
    modifiedEntities: {
      TankGaugingMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTankGauging.ParamsDefinition;
    rid: 'ri.action.record-tank-gauging';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-tank-gauging';

    signatures: recordTankGauging.Signatures;
  };
  apiName: 'recordTankGauging';
  type: 'action';
  unsanitizedApiName: 'record-tank-gauging';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTankGauging: recordTankGauging = {
  apiName: 'recordTankGauging',
  type: 'action',
  unsanitizedApiName: 'record-tank-gauging',
  osdkMetadata: $osdkMetadata,
};
