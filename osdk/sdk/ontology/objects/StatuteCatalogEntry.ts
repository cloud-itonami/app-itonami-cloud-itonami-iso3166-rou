import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryRecord } from './MarketEntryRecord.js';
import type { CultureFact } from './CultureFact.js';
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

export namespace StatuteCatalogEntry {
  export type PropertyKeys =
    | 'catalogSource'
    | 'citationUrl'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastFetchedAt'
    | 'sourceTier'
    | 'specBasis'
    | 'statuteId'
    | 'statuteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly informedCultureFacts: CultureFact.ObjectSet;
    readonly supportedMarketEntryRecords: $SingleLinkAccessor<MarketEntryRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogSource'
     */
    readonly catalogSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CitationUrl'
     */
    readonly citationUrl: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'LastFetchedAt'
     */
    readonly lastFetchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceTier'
     */
    readonly sourceTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecBasis'
     */
    readonly specBasis: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteId'
     */
    readonly statuteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StatuteName'
     */
    readonly statuteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatuteCatalogEntry, StatuteCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteCatalogEntry.Props = keyof StatuteCatalogEntry.Props,
  > = $Osdk.Instance<StatuteCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteCatalogEntry.Props = keyof StatuteCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatuteCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatuteCatalogEntry';
  primaryKeyApiName: 'statuteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatuteCatalogEntry.ObjectSet;
    props: StatuteCatalogEntry.Props;
    linksType: StatuteCatalogEntry.Links;
    strictProps: StatuteCatalogEntry.StrictProps;
    requiredProps: 'statuteId';
    apiName: 'StatuteCatalogEntry';
    description: 'A single Romanian statute or law tracked in the general-law compliance catalog with provenance-disclosed citations.';
    displayName: 'Statute Catalog Entry';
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
      informedCultureFacts: $ObjectMetadata.Link<CultureFact, true>;
      supportedMarketEntryRecords: $ObjectMetadata.Link<MarketEntryRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statuteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogSource'
       */
      catalogSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CitationUrl'
       */
      citationUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastFetchedAt'
       */
      lastFetchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceTier'
       */
      sourceTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecBasis'
       */
      specBasis: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteId'
       */
      statuteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteName'
       */
      statuteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatuteCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'statuteId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatuteCatalogEntry = {
  type: 'object',
  apiName: 'StatuteCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statuteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatuteCatalogEntry',
  },
} satisfies StatuteCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as StatuteCatalogEntry;
