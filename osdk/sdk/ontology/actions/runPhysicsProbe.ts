import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPhysicsProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measurementValue: {
      displayName: 'MeasurementValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    probeName: {
      displayName: 'ProbeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probeSucceeded: {
      displayName: 'ProbeSucceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Executes a physics.edn probe via the physical-AI bot's process-physics solvers and records the measurement result.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly measurementValue: ActionParam.PrimitiveType<'double'>;

    readonly probeName: ActionParam.PrimitiveType<'string'>;

    readonly probeSucceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a physics.edn probe via the physical-AI bot's process-physics solvers and records the measurement result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPhysicsProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPhysicsProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a physics.edn probe via the physical-AI bot's process-physics solvers and records the measurement result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [exitCode]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"double">} measurementValue
 * @param {ActionParam.PrimitiveType<"string">} probeName
 * @param {ActionParam.PrimitiveType<"boolean">} [probeSucceeded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPhysicsProbe extends ActionDefinition<runPhysicsProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPhysicsProbe';
    description: "Executes a physics.edn probe via the physical-AI bot's process-physics solvers and records the measurement result.";
    displayName: 'Run Physics Probe';
    modifiedEntities: {
      PhysicsProbeResult: {
        created: true;
        modified: false;
      };
    };
    parameters: runPhysicsProbe.ParamsDefinition;
    rid: 'ri.action.run-physics-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-physics-probe';

    signatures: runPhysicsProbe.Signatures;
  };
  apiName: 'runPhysicsProbe';
  type: 'action';
  unsanitizedApiName: 'run-physics-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPhysicsProbe: runPhysicsProbe = {
  apiName: 'runPhysicsProbe',
  type: 'action',
  unsanitizedApiName: 'run-physics-probe',
  osdkMetadata: $osdkMetadata,
};
