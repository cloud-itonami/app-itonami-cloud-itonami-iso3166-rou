import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateMarketEntryCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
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
    cuiUnverified: {
      displayName: 'CuiUnverified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    euEstablishmentMissing: {
      displayName: 'EuEstablishmentMissing';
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
    hasEuEstablishment: {
      displayName: 'HasEuEstablishment';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresEuEstablishment: {
      displayName: 'RequiresEuEstablishment';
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
   * Trigger the compliance governor pipeline to evaluate a market-entry record against statute catalog and registry data, producing a governor status update.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cuiUnverified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly euEstablishmentMissing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasEuEstablishment?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly requiresEuEstablishment: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the compliance governor pipeline to evaluate a market-entry record against statute catalog and registry data, producing a governor status update.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateMarketEntryCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateMarketEntryCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the compliance governor pipeline to evaluate a market-entry record against statute catalog and registry data, producing a governor status update.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [cuiUnverified]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [euEstablishmentMissing]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasEuEstablishment]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"boolean">} requiresEuEstablishment
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateMarketEntryCompliance extends ActionDefinition<evaluateMarketEntryCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateMarketEntryCompliance';
    description: 'Trigger the compliance governor pipeline to evaluate a market-entry record against statute catalog and registry data, producing a governor status update.';
    displayName: 'Evaluate Market Entry Compliance';
    modifiedEntities: {
      MarketEntryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateMarketEntryCompliance.ParamsDefinition;
    rid: 'ri.action.evaluate-market-entry-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-market-entry-compliance';

    signatures: evaluateMarketEntryCompliance.Signatures;
  };
  apiName: 'evaluateMarketEntryCompliance';
  type: 'action';
  unsanitizedApiName: 'evaluate-market-entry-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateMarketEntryCompliance: evaluateMarketEntryCompliance = {
  apiName: 'evaluateMarketEntryCompliance',
  type: 'action',
  unsanitizedApiName: 'evaluate-market-entry-compliance',
  osdkMetadata: $osdkMetadata,
};
