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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5210 under ADR-2608130100 and ADR-0093.",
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

export const objTankIntakeRecord = defineObject({
  apiName: "TankIntakeRecord",
  displayName: "Tank Intake Record",
  pluralDisplayName: "Tank Intake Records",
  description: "A record of product received into a storage tank at the terminal, including volume, product type, and source vessel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankId: str(),
    productType: str(),
    volumeLiters: dbl(),
    sourceVesselId: str(),
    intakeTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction assessment of tank overfill risk, tank integrity (API-653), and bonding/grounding compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    overfillRiskScore: dbl(),
    integrityStatus: str(),
    bondingGroundingStatus: str(),
    assessmentTimestamp: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageCommit = defineObject({
  apiName: "StorageCommit",
  displayName: "Storage Commitment",
  pluralDisplayName: "Storage Commitments",
  description: "A formal commitment to hold product in a specific tank for a defined period under regulatory oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankId: str(),
    committedVolumeLiters: dbl(),
    commitmentStart: ts(),
    commitmentEnd: ts(),
    operatorId: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyTransfer = defineObject({
  apiName: "CustodyTransfer",
  displayName: "Custody Transfer Record",
  pluralDisplayName: "Custody Transfer Records",
  description: "A record of custody transfer between parties, including volume reconciliation and measurement verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankId: str(),
    transferVolumeLiters: dbl(),
    receivingPartyId: str(),
    transferTimestamp: ts(),
    measurementVerified: bool(),
    productType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerminalOperator = defineObject({
  apiName: "TerminalOperator",
  displayName: "Terminal Operator",
  pluralDisplayName: "Terminal Operators",
  description: "An entity authorized to operate a terminal or depot facility under regulatory oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    facilityId: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTankGaugingMeasurement = defineObject({
  apiName: "TankGaugingMeasurement",
  displayName: "Tank Gauging Measurement",
  pluralDisplayName: "Tank Gauging Measurements",
  description: "A measurement record from tank gauging systems used for inventory reconciliation and overfill prevention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankId: str(),
    measuredLevelMm: dbl(),
    measuredVolumeLiters: dbl(),
    measurementTimestamp: ts(),
    gaugeType: str(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTankIntakeForTank = defineLink({
  apiName: "tankIntakeForTank",
  one: {
    object: objTankIntakeRecord,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankGaugingMeasurement,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryAssessmentForTank = defineLink({
  apiName: "regulatoryAssessmentForTank",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankGaugingMeasurement,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorageCommitForOperator = defineLink({
  apiName: "storageCommitForOperator",
  one: {
    object: objStorageCommit,
    metadata: {
      apiName: "commitments",
      displayName: "commitments",
      pluralDisplayName: "commitments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerminalOperator,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyTransferFromCommit = defineLink({
  apiName: "custodyTransferFromCommit",
  one: {
    object: objCustodyTransfer,
    metadata: {
      apiName: "transfers",
      displayName: "transfers",
      pluralDisplayName: "transfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageCommit,
    metadata: {
      apiName: "commitment",
      displayName: "commitment",
      pluralDisplayName: "commitment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorOperatesFacility = defineLink({
  apiName: "operatorOperatesFacility",
  one: {
    object: objTerminalOperator,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankIntakeRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveTankIntake = defineCreateObjectAction({
  objectType: objTankIntakeRecord,
  apiName: "approve-tank-intake",
  displayName: "Approve Tank Intake",
  description: "Approve a tank intake record after verifying volume and product type against regulatory thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tankId: reqStr(),
    productType: reqStr(),
    volumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "run-regulatory-assessment",
  displayName: "Run Regulatory Assessment",
  description: "Execute a per-jurisdiction regulatory assessment covering overfill risk, API-653 integrity, and bonding/grounding compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    overfillRiskScore: reqDbl(),
    integrityStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateStorageCommit = defineCreateObjectAction({
  objectType: objStorageCommit,
  apiName: "create-storage-commit",
  displayName: "Create Storage Commitment",
  description: "Create a formal storage commitment for a tank, locking capacity and initiating regulatory monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tankId: reqStr(),
    committedVolumeLiters: reqDbl(),
    commitmentStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteCustodyTransfer = defineCreateObjectAction({
  objectType: objCustodyTransfer,
  apiName: "execute-custody-transfer",
  displayName: "Execute Custody Transfer",
  description: "Record and validate a custody transfer event with volume reconciliation and measurement verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tankId: reqStr(),
    transferVolumeLiters: reqDbl(),
    receivingPartyId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTerminalOperator = defineCreateObjectAction({
  objectType: objTerminalOperator,
  apiName: "register-terminal-operator",
  displayName: "Register Terminal Operator",
  description: "Register a new terminal operator entity with license verification and facility assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    facilityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTankGauging = defineCreateObjectAction({
  objectType: objTankGaugingMeasurement,
  apiName: "record-tank-gauging",
  displayName: "Record Tank Gauging",
  description: "Record a tank gauging measurement for inventory reconciliation and overfill prevention monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tankId: reqStr(),
    measuredLevelMm: reqDbl(),
    measuredVolumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
