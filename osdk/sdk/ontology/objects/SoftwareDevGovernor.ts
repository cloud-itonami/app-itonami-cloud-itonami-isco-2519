import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SoftwareDevAdvisor } from './SoftwareDevAdvisor.js';
import type { SoftwareDevDecision } from './SoftwareDevDecision.js';
import type { PhysicsProbeResult } from './PhysicsProbeResult.js';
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

export namespace SoftwareDevGovernor {
  export type PropertyKeys =
    | 'auditTrailId'
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governanceVerdict'
    | 'governedAt'
    | 'policySetId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorNode: $SingleLinkAccessor<SoftwareDevAdvisor>;
    readonly governorNodes: SoftwareDevDecision.ObjectSet;
    readonly governorNodesViaGovernorToPhysicsProbe: PhysicsProbeResult.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditTrailId'
     */
    readonly auditTrailId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['double'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'GovernanceVerdict'
     */
    readonly governanceVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernedAt'
     */
    readonly governedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicySetId'
     */
    readonly policySetId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SoftwareDevGovernor, SoftwareDevGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SoftwareDevGovernor.Props = keyof SoftwareDevGovernor.Props,
  > = $Osdk.Instance<SoftwareDevGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SoftwareDevGovernor.Props = keyof SoftwareDevGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SoftwareDevGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SoftwareDevGovernor';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SoftwareDevGovernor.ObjectSet;
    props: SoftwareDevGovernor.Props;
    linksType: SoftwareDevGovernor.Links;
    strictProps: SoftwareDevGovernor.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SoftwareDevGovernor';
    description: 'The governance node that applies policy constraints, ISCO-08 compliance checks, and audit rules to advisor recommendations.';
    displayName: 'Governor Node';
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
      governorNode: $ObjectMetadata.Link<SoftwareDevAdvisor, false>;
      governorNodes: $ObjectMetadata.Link<SoftwareDevDecision, true>;
      governorNodesViaGovernorToPhysicsProbe: $ObjectMetadata.Link<PhysicsProbeResult, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditTrailId'
       */
      auditTrailId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceVerdict'
       */
      governanceVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernedAt'
       */
      governedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicySetId'
       */
      policySetId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SoftwareDevGovernor';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SoftwareDevGovernor = {
  type: 'object',
  apiName: 'SoftwareDevGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SoftwareDevGovernor',
  },
} satisfies SoftwareDevGovernor & { internalDoNotUseMetadata: { rid: string } } as SoftwareDevGovernor;
