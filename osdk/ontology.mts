import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSoftwareDevIntake = defineObject({
  apiName: "SoftwareDevIntake",
  displayName: "Intake Record",
  pluralDisplayName: "Intake Records",
  description: "A cognitive intake event capturing a software QA or analysis request entering the ISCO-2519 pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestTitle: str(),
    requesterId: str(),
    submittedAt: ts(),
    complexityScore: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoftwareDevAdvisor = defineObject({
  apiName: "SoftwareDevAdvisor",
  displayName: "Advisor Node",
  pluralDisplayName: "Advisor Nodes",
  description: "The cognitive advisor node in the langgraph StateGraph that produces recommendations for software QA decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorModel: str(),
    recommendationText: str(),
    confidenceScore: dbl(),
    generatedAt: ts(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoftwareDevGovernor = defineObject({
  apiName: "SoftwareDevGovernor",
  displayName: "Governor Node",
  pluralDisplayName: "Governor Nodes",
  description: "The governance node that applies policy constraints, ISCO-08 compliance checks, and audit rules to advisor recommendations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policySetId: str(),
    governanceVerdict: str(),
    auditTrailId: str(),
    governedAt: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoftwareDevDecision = defineObject({
  apiName: "SoftwareDevDecision",
  displayName: "Decision Record",
  pluralDisplayName: "Decision Records",
  description: "The final decision artifact produced after governance, representing commit or hold outcomes in the StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decidedBy: str(),
    decidedAt: ts(),
    rationale: str(),
    escalationLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing state transitions across the cognitive pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateTransition: str(),
    actorId: str(),
    recordedAt: ts(),
    checksum: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsProbeResult = defineObject({
  apiName: "PhysicsProbeResult",
  displayName: "Physics Probe Result",
  pluralDisplayName: "Physics Probe Results",
  description: "Measurement output from the physical-AI bot's physics.edn probe, used to validate cognitive process behavior against process-physics solvers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeName: str(),
    measurementValue: dbl(),
    measuredAt: ts(),
    exitCode: int(),
    probeSucceeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeToAdvisor = defineLink({
  apiName: "intakeToAdvisor",
  one: {
    object: objSoftwareDevIntake,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareDevAdvisor,
    metadata: {
      apiName: "advisorNode",
      displayName: "advisorNode",
      pluralDisplayName: "advisorNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorToGovernor = defineLink({
  apiName: "advisorToGovernor",
  one: {
    object: objSoftwareDevAdvisor,
    metadata: {
      apiName: "advisorNodes",
      displayName: "advisorNodes",
      pluralDisplayName: "advisorNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareDevGovernor,
    metadata: {
      apiName: "governorNode",
      displayName: "governorNode",
      pluralDisplayName: "governorNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorToDecision = defineLink({
  apiName: "governorToDecision",
  one: {
    object: objSoftwareDevGovernor,
    metadata: {
      apiName: "governorNodes",
      displayName: "governorNodes",
      pluralDisplayName: "governorNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareDevDecision,
    metadata: {
      apiName: "decisionRecords",
      displayName: "decisionRecords",
      pluralDisplayName: "decisionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionToAuditEntry = defineLink({
  apiName: "decisionToAuditEntry",
  one: {
    object: objSoftwareDevDecision,
    metadata: {
      apiName: "decisionRecords",
      displayName: "decisionRecords",
      pluralDisplayName: "decisionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorToPhysicsProbe = defineLink({
  apiName: "governorToPhysicsProbe",
  one: {
    object: objSoftwareDevGovernor,
    metadata: {
      apiName: "governorNodesViaGovernorToPhysicsProbe",
      displayName: "governorNodesViaGovernorToPhysicsProbe",
      pluralDisplayName: "governorNodesViaGovernorToPhysicsProbe",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsProbeResult,
    metadata: {
      apiName: "probeResults",
      displayName: "probeResults",
      pluralDisplayName: "probeResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitQaIntake = defineCreateObjectAction({
  objectType: objSoftwareDevIntake,
  apiName: "submit-qa-intake",
  displayName: "Submit QA Intake",
  description: "Creates a new SoftwareDevIntake record when a software QA or analysis request enters the ISCO-2519 cognitive pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestTitle: reqStr(),
    requesterId: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisory = defineCreateObjectAction({
  objectType: objSoftwareDevAdvisor,
  apiName: "generate-advisory",
  displayName: "Generate Advisory",
  description: "Triggers the advisor node to produce a recommendation for a given intake, applying LLM-first cognitive reasoning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advisorModel: reqStr(),
    recommendationText: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyGovernance = defineCreateObjectAction({
  objectType: objSoftwareDevGovernor,
  apiName: "apply-governance",
  displayName: "Apply Governance",
  description: "Runs the governor node to apply ISCO-08 policy constraints and compliance checks to an advisor recommendation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policySetId: reqStr(),
    governanceVerdict: reqStr(),
    auditTrailId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDecision = defineCreateObjectAction({
  objectType: objSoftwareDevDecision,
  apiName: "record-decision",
  displayName: "Record Decision",
  description: "Finalizes a decision (commit, hold, or escalate) after governance, with optional human-approval interrupt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decidedBy: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a state transition in the cognitive pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stateTransition: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsProbe = defineCreateObjectAction({
  objectType: objPhysicsProbeResult,
  apiName: "run-physics-probe",
  displayName: "Run Physics Probe",
  description: "Executes a physics.edn probe via the physical-AI bot's process-physics solvers and records the measurement result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeName: reqStr(),
    measurementValue: reqDbl(),
    measuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
