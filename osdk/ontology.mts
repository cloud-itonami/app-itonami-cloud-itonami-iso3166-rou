import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-rou under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryRecord = defineObject({
  apiName: "MarketEntryRecord",
  displayName: "Market Entry Record",
  pluralDisplayName: "Market Entry Records",
  description: "A company's market-entry filing in Romania, tracked through the ONRC registry and compliance governor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    iso3166Code: str(),
    requiresEuEstablishment: bool(),
    hasEuEstablishment: bool(),
    euEstablishmentMissing: bool(),
    cuiUnverified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCatalogEntry = defineObject({
  apiName: "StatuteCatalogEntry",
  displayName: "Statute Catalog Entry",
  pluralDisplayName: "Statute Catalog Entrys",
  description: "A single Romanian statute or law tracked in the general-law compliance catalog with provenance-disclosed citations.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteName: str(),
    catalogSource: str(),
    citationUrl: str(),
    sourceTier: str(),
    specBasis: bool(),
    lastFetchedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance StateGraph pipeline, from facts ingestion through governor approval.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    interruptBefore: bool(),
    graphState: str(),
    startedAt: ts(),
    completedAt: ts(),
    hardCheckTriggered: bool(),
    entityId: str(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "An entry in the ONRC (Oficiul Național al Registrului Comerțului) corporate registry with citation provenance.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    onrcNumber: str(),
    registrationDate: ts(),
    registryStatus: str(),
    citationProvenance: str(),
    lastSyncedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A cultural or contextual fact about Romanian market-entry requirements, tracked in the culture facts catalog.",
  primaryKeyPropertyApiName: "cultureFactId",
  titlePropertyApiName: "cultureFactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureFactId: str(),
    factDescription: str(),
    sourceNamespace: str(),
    verified: bool(),
    lastUpdatedAt: ts(),
    statuteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorContract = defineObject({
  apiName: "GovernorContract",
  displayName: "Governor Contract",
  pluralDisplayName: "Governor Contracts",
  description: "A contract definition for the Market-Entry Compliance Governor, specifying HARD checks and approval gates.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractName: str(),
    hardCheckCount: int(),
    specBasisRequired: bool(),
    evidenceIncompleteCheck: bool(),
    euEstablishmentCheck: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMarketEntryHasStatuteBasis = defineLink({
  apiName: "marketEntryHasStatuteBasis",
  one: {
    object: objMarketEntryRecord,
    metadata: {
      apiName: "statuteBasisEntries",
      displayName: "statuteBasisEntries",
      pluralDisplayName: "statuteBasisEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "supportedMarketEntryRecords",
      displayName: "supportedMarketEntryRecords",
      pluralDisplayName: "supportedMarketEntryRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryTraversesPhase = defineLink({
  apiName: "marketEntryTraversesPhase",
  one: {
    object: objMarketEntryRecord,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "traversedMarketEntryRecords",
      displayName: "traversedMarketEntryRecords",
      pluralDisplayName: "traversedMarketEntryRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryRegisteredIn = defineLink({
  apiName: "marketEntryRegisteredIn",
  one: {
    object: objMarketEntryRecord,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryEntry,
    metadata: {
      apiName: "registeredMarketEntryRecords",
      displayName: "registeredMarketEntryRecords",
      pluralDisplayName: "registeredMarketEntryRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteInformsCultureFact = defineLink({
  apiName: "statuteInformsCultureFact",
  one: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "informedCultureFacts",
      displayName: "informedCultureFacts",
      pluralDisplayName: "informedCultureFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFact,
    metadata: {
      apiName: "informingStatuteEntries",
      displayName: "informingStatuteEntries",
      pluralDisplayName: "informingStatuteEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const linkGovernorContractGovernsPhase = defineLink({
  apiName: "governorContractGovernsPhase",
  one: {
    object: objGovernorContract,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governingContracts",
      displayName: "governingContracts",
      pluralDisplayName: "governingContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const actionEvaluateMarketEntryCompliance = defineCreateObjectAction({
  objectType: objMarketEntryRecord,
  apiName: "evaluate-market-entry-compliance",
  displayName: "Evaluate Market Entry Compliance",
  description: "Trigger the compliance governor pipeline to evaluate a market-entry record against statute catalog and registry data, producing a governor status update.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    iso3166Code: reqStr(),
    requiresEuEstablishment: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFetchStatuteSource = defineCreateObjectAction({
  objectType: objStatuteCatalogEntry,
  apiName: "fetch-statute-source",
  displayName: "Fetch Statute Source",
  description: "Re-fetch the official source document for a statute catalog entry, updating citation URL, source tier, and last-fetched timestamp.",
  status: "active",
  parameterConfiguration: {
    statuteId: reqStr(),
    statuteName: reqStr(),
    catalogSource: reqStr(),
    citationUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a compliance phase to its next state in the StateGraph, respecting interrupt-before gates and hard-check triggers.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    interruptBefore: reqBool(),
    graphState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncRegistryEntry = defineCreateObjectAction({
  objectType: objRegistryEntry,
  apiName: "sync-registry-entry",
  displayName: "Sync Registry Entry",
  description: "Synchronize a registry entry with the ONRC corporate registry, updating status and last-synced timestamp.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    onrcNumber: reqStr(),
    registrationDate: reqTs(),
    registryStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureFact = defineCreateObjectAction({
  objectType: objCultureFact,
  apiName: "verify-culture-fact",
  displayName: "Verify Culture Fact",
  description: "Verify a culture fact against an official Romanian source, updating the verified flag and last-updated timestamp.",
  status: "active",
  parameterConfiguration: {
    cultureFactId: reqStr(),
    factDescription: reqStr(),
    sourceNamespace: reqStr(),
    verified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorContract = defineCreateObjectAction({
  objectType: objGovernorContract,
  apiName: "approve-governor-contract",
  displayName: "Approve Governor Contract",
  description: "Approve or ratify a governor contract definition, confirming its HARD checks and spec-basis requirements are current.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractName: reqStr(),
    hardCheckCount: reqInt(),
    specBasisRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
