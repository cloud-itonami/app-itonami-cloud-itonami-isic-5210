import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeCustodyTransfer {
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
    measurementVerified: {
      displayName: 'MeasurementVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivingPartyId: {
      displayName: 'ReceivingPartyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tankId: {
      displayName: 'TankId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferTimestamp: {
      displayName: 'TransferTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transferVolumeLiters: {
      displayName: 'TransferVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record and validate a custody transfer event with volume reconciliation and measurement verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measurementVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productType?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivingPartyId: ActionParam.PrimitiveType<'string'>;

    readonly tankId: ActionParam.PrimitiveType<'string'>;

    readonly transferTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transferVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record and validate a custody transfer event with volume reconciliation and measurement verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeCustodyTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeCustodyTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record and validate a custody transfer event with volume reconciliation and measurement verification.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [measurementVerified]
 * @param {ActionParam.PrimitiveType<"string">} [productType]
 * @param {ActionParam.PrimitiveType<"string">} receivingPartyId
 * @param {ActionParam.PrimitiveType<"string">} tankId
 * @param {ActionParam.PrimitiveType<"timestamp">} [transferTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} transferVolumeLiters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeCustodyTransfer extends ActionDefinition<executeCustodyTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeCustodyTransfer';
    description: 'Record and validate a custody transfer event with volume reconciliation and measurement verification.';
    displayName: 'Execute Custody Transfer';
    modifiedEntities: {
      CustodyTransfer: {
        created: true;
        modified: false;
      };
    };
    parameters: executeCustodyTransfer.ParamsDefinition;
    rid: 'ri.action.execute-custody-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-custody-transfer';

    signatures: executeCustodyTransfer.Signatures;
  };
  apiName: 'executeCustodyTransfer';
  type: 'action';
  unsanitizedApiName: 'execute-custody-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeCustodyTransfer: executeCustodyTransfer = {
  apiName: 'executeCustodyTransfer',
  type: 'action',
  unsanitizedApiName: 'execute-custody-transfer',
  osdkMetadata: $osdkMetadata,
};
