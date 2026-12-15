export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-npl" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166nplmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Npl" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nepal Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent market-entry compliance governor that guides incorporated operators through Nepal's public-procurement registration, tax/business licensing, and local-content rules." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-npl-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementRegistration": "registrationId",
  "TaxRegistration": "taxRegId",
  "LocalContentRule": "ruleId",
  "CompliancePhase": "phaseId",
  "RegulatoryChange": "changeId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-for-procurement": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "registrationId"
  },
  "update-tax-compliance-status": {
    "objectType": "TaxRegistration",
    "primaryKey": "taxRegId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "flag-regulatory-change": {
    "objectType": "RegulatoryChange",
    "primaryKey": "changeId"
  },
  "renew-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "registrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
