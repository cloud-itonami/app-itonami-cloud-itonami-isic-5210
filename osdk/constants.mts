export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5210" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-521-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.terminalstorageisic5210" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5210" as const;
export const ONTOLOGY_DISPLAY_NAME = "Terminal Storage Governor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5210 terminal/depot storage operations covering tank intake, regulatory assessment, storage commit, and custody transfer." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/terminal-storage-isic-5210-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TankIntakeRecord": "entityId",
  "RegulatoryAssessment": "entityId",
  "StorageCommit": "entityId",
  "CustodyTransfer": "entityId",
  "TerminalOperator": "entityId",
  "TankGaugingMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-tank-intake": {
    "objectType": "TankIntakeRecord",
    "primaryKey": "entityId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "create-storage-commit": {
    "objectType": "StorageCommit",
    "primaryKey": "entityId"
  },
  "execute-custody-transfer": {
    "objectType": "CustodyTransfer",
    "primaryKey": "entityId"
  },
  "register-terminal-operator": {
    "objectType": "TerminalOperator",
    "primaryKey": "entityId"
  },
  "record-tank-gauging": {
    "objectType": "TankGaugingMeasurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
