import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompliancePhase } from './CompliancePhase.js';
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

export namespace GovernorContract {
  export type PropertyKeys =
    | 'contractId'
    | 'contractName'
    | 'createdAt'
    | 'egressPermitted'
    | 'euEstablishmentCheck'
    | 'evidenceIncompleteCheck'
    | 'executionMode'
    | 'governanceStatus'
    | 'hardCheckCount'
    | 'lastModifiedAt'
    | 'specBasisRequired'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedPhases: CompliancePhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ContractName'
     */
    readonly contractName: $PropType['string'] | undefined;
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
     *   display name: 'EuEstablishmentCheck'
     */
    readonly euEstablishmentCheck: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceIncompleteCheck'
     */
    readonly evidenceIncompleteCheck: $PropType['boolean'] | undefined;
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
     *   display name: 'HardCheckCount'
     */
    readonly hardCheckCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecBasisRequired'
     */
    readonly specBasisRequired: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernorContract, GovernorContract.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorContract.Props = keyof GovernorContract.Props,
  > = $Osdk.Instance<GovernorContract, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorContract.Props = keyof GovernorContract.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorContract extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorContract';
  primaryKeyApiName: 'contractId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorContract.ObjectSet;
    props: GovernorContract.Props;
    linksType: GovernorContract.Links;
    strictProps: GovernorContract.StrictProps;
    requiredProps: 'contractId';
    apiName: 'GovernorContract';
    description: 'A contract definition for the Market-Entry Compliance Governor, specifying HARD checks and approval gates.';
    displayName: 'Governor Contract';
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
      governedPhases: $ObjectMetadata.Link<CompliancePhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contractId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractName'
       */
      contractName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EuEstablishmentCheck'
       */
      euEstablishmentCheck: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceIncompleteCheck'
       */
      evidenceIncompleteCheck: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'HardCheckCount'
       */
      hardCheckCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecBasisRequired'
       */
      specBasisRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.GovernorContract';
    status: 'ACTIVE';
    titleProperty: 'contractId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorContract = {
  type: 'object',
  apiName: 'GovernorContract',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contractId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorContract',
  },
} satisfies GovernorContract & { internalDoNotUseMetadata: { rid: string } } as GovernorContract;
