import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fetchStatuteSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogSource: {
      displayName: 'CatalogSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citationUrl: {
      displayName: 'CitationUrl';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    lastFetchedAt: {
      displayName: 'LastFetchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceTier: {
      displayName: 'SourceTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    specBasis: {
      displayName: 'SpecBasis';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    statuteId: {
      displayName: 'StatuteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteName: {
      displayName: 'StatuteName';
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
   * Re-fetch the official source document for a statute catalog entry, updating citation URL, source tier, and last-fetched timestamp.
   */
  export interface Params {
    readonly catalogSource: ActionParam.PrimitiveType<'string'>;

    readonly citationUrl: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastFetchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly specBasis?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly statuteId: ActionParam.PrimitiveType<'string'>;

    readonly statuteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-fetch the official source document for a statute catalog entry, updating citation URL, source tier, and last-fetched timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fetchStatuteSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fetchStatuteSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-fetch the official source document for a statute catalog entry, updating citation URL, source tier, and last-fetched timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogSource
 * @param {ActionParam.PrimitiveType<"string">} citationUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFetchedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceTier]
 * @param {ActionParam.PrimitiveType<"boolean">} [specBasis]
 * @param {ActionParam.PrimitiveType<"string">} statuteId
 * @param {ActionParam.PrimitiveType<"string">} statuteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fetchStatuteSource extends ActionDefinition<fetchStatuteSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fetchStatuteSource';
    description: 'Re-fetch the official source document for a statute catalog entry, updating citation URL, source tier, and last-fetched timestamp.';
    displayName: 'Fetch Statute Source';
    modifiedEntities: {
      StatuteCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: fetchStatuteSource.ParamsDefinition;
    rid: 'ri.action.fetch-statute-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fetch-statute-source';

    signatures: fetchStatuteSource.Signatures;
  };
  apiName: 'fetchStatuteSource';
  type: 'action';
  unsanitizedApiName: 'fetch-statute-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const fetchStatuteSource: fetchStatuteSource = {
  apiName: 'fetchStatuteSource',
  type: 'action',
  unsanitizedApiName: 'fetch-statute-source',
  osdkMetadata: $osdkMetadata,
};
