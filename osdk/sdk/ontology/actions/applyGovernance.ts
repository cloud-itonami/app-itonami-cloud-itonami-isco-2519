import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTrailId: {
      displayName: 'AuditTrailId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
      nullable: false;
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
    governanceVerdict: {
      displayName: 'GovernanceVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governedAt: {
      displayName: 'GovernedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policySetId: {
      displayName: 'PolicySetId';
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
   * Runs the governor node to apply ISCO-08 policy constraints and compliance checks to an advisor recommendation.
   */
  export interface Params {
    readonly auditTrailId: ActionParam.PrimitiveType<'string'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceVerdict: ActionParam.PrimitiveType<'string'>;

    readonly governedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policySetId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the governor node to apply ISCO-08 policy constraints and compliance checks to an advisor recommendation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the governor node to apply ISCO-08 policy constraints and compliance checks to an advisor recommendation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditTrailId
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceVerdict
 * @param {ActionParam.PrimitiveType<"timestamp">} [governedAt]
 * @param {ActionParam.PrimitiveType<"string">} policySetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyGovernance extends ActionDefinition<applyGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyGovernance';
    description: 'Runs the governor node to apply ISCO-08 policy constraints and compliance checks to an advisor recommendation.';
    displayName: 'Apply Governance';
    modifiedEntities: {
      SoftwareDevGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: applyGovernance.ParamsDefinition;
    rid: 'ri.action.apply-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-governance';

    signatures: applyGovernance.Signatures;
  };
  apiName: 'applyGovernance';
  type: 'action';
  unsanitizedApiName: 'apply-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyGovernance: applyGovernance = {
  apiName: 'applyGovernance',
  type: 'action',
  unsanitizedApiName: 'apply-governance',
  osdkMetadata: $osdkMetadata,
};
