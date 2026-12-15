import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createStorageCommit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitmentEnd: {
      displayName: 'CommitmentEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    commitmentStart: {
      displayName: 'CommitmentStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    committedVolumeLiters: {
      displayName: 'CommittedVolumeLiters';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Create a formal storage commitment for a tank, locking capacity and initiating regulatory monitoring.
   */
  export interface Params {
    readonly commitmentEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly commitmentStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly committedVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tankId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a formal storage commitment for a tank, locking capacity and initiating regulatory monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createStorageCommit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createStorageCommit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a formal storage commitment for a tank, locking capacity and initiating regulatory monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [commitmentEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} commitmentStart
 * @param {ActionParam.PrimitiveType<"double">} committedVolumeLiters
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} tankId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createStorageCommit extends ActionDefinition<createStorageCommit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createStorageCommit';
    description: 'Create a formal storage commitment for a tank, locking capacity and initiating regulatory monitoring.';
    displayName: 'Create Storage Commitment';
    modifiedEntities: {
      StorageCommit: {
        created: true;
        modified: false;
      };
    };
    parameters: createStorageCommit.ParamsDefinition;
    rid: 'ri.action.create-storage-commit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-storage-commit';

    signatures: createStorageCommit.Signatures;
  };
  apiName: 'createStorageCommit';
  type: 'action';
  unsanitizedApiName: 'create-storage-commit';
  osdkMetadata: typeof $osdkMetadata;
}

export const createStorageCommit: createStorageCommit = {
  apiName: 'createStorageCommit',
  type: 'action',
  unsanitizedApiName: 'create-storage-commit',
  osdkMetadata: $osdkMetadata,
};
