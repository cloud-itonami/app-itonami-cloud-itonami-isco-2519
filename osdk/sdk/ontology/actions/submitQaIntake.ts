import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitQaIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complexityScore: {
      displayName: 'ComplexityScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requesterId: {
      displayName: 'RequesterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestTitle: {
      displayName: 'RequestTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new SoftwareDevIntake record when a software QA or analysis request enters the ISCO-2519 cognitive pipeline.
   */
  export interface Params {
    readonly complexityScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requesterId: ActionParam.PrimitiveType<'string'>;

    readonly requestTitle: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new SoftwareDevIntake record when a software QA or analysis request enters the ISCO-2519 cognitive pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitQaIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitQaIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new SoftwareDevIntake record when a software QA or analysis request enters the ISCO-2519 cognitive pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [complexityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} requesterId
 * @param {ActionParam.PrimitiveType<"string">} requestTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitQaIntake extends ActionDefinition<submitQaIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitQaIntake';
    description: 'Creates a new SoftwareDevIntake record when a software QA or analysis request enters the ISCO-2519 cognitive pipeline.';
    displayName: 'Submit QA Intake';
    modifiedEntities: {
      SoftwareDevIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitQaIntake.ParamsDefinition;
    rid: 'ri.action.submit-qa-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-qa-intake';

    signatures: submitQaIntake.Signatures;
  };
  apiName: 'submitQaIntake';
  type: 'action';
  unsanitizedApiName: 'submit-qa-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitQaIntake: submitQaIntake = {
  apiName: 'submitQaIntake',
  type: 'action',
  unsanitizedApiName: 'submit-qa-intake',
  osdkMetadata: $osdkMetadata,
};
