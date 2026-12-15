import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractName: {
      displayName: 'ContractName';
      multiplicity: false;
      nullable: false;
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
    euEstablishmentCheck: {
      displayName: 'EuEstablishmentCheck';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    evidenceIncompleteCheck: {
      displayName: 'EvidenceIncompleteCheck';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    hardCheckCount: {
      displayName: 'HardCheckCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specBasisRequired: {
      displayName: 'SpecBasisRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Approve or ratify a governor contract definition, confirming its HARD checks and spec-basis requirements are current.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly euEstablishmentCheck?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly evidenceIncompleteCheck?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardCheckCount: ActionParam.PrimitiveType<'integer'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specBasisRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve or ratify a governor contract definition, confirming its HARD checks and spec-basis requirements are current.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve or ratify a governor contract definition, confirming its HARD checks and spec-basis requirements are current.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [euEstablishmentCheck]
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceIncompleteCheck]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} hardCheckCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} specBasisRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorContract extends ActionDefinition<approveGovernorContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorContract';
    description: 'Approve or ratify a governor contract definition, confirming its HARD checks and spec-basis requirements are current.';
    displayName: 'Approve Governor Contract';
    modifiedEntities: {
      GovernorContract: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorContract.ParamsDefinition;
    rid: 'ri.action.approve-governor-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-contract';

    signatures: approveGovernorContract.Signatures;
  };
  apiName: 'approveGovernorContract';
  type: 'action';
  unsanitizedApiName: 'approve-governor-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorContract: approveGovernorContract = {
  apiName: 'approveGovernorContract',
  type: 'action',
  unsanitizedApiName: 'approve-governor-contract',
  osdkMetadata: $osdkMetadata,
};
