export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-rou" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166rou" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Rou" as const;
export const ONTOLOGY_DISPLAY_NAME = "Romania Market-Entry & Statute Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Romanian market-entry compliance, statute catalog, and procurement governance for entities operating under ISO 3166-1 alpha-3 code ROU." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-rou-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryRecord": "entityId",
  "StatuteCatalogEntry": "statuteId",
  "CompliancePhase": "phaseId",
  "RegistryEntry": "registryId",
  "CultureFact": "cultureFactId",
  "GovernorContract": "contractId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-market-entry-compliance": {
    "objectType": "MarketEntryRecord",
    "primaryKey": "entityId"
  },
  "fetch-statute-source": {
    "objectType": "StatuteCatalogEntry",
    "primaryKey": "statuteId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "sync-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "registryId"
  },
  "verify-culture-fact": {
    "objectType": "CultureFact",
    "primaryKey": "cultureFactId"
  },
  "approve-governor-contract": {
    "objectType": "GovernorContract",
    "primaryKey": "contractId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
