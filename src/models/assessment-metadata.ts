import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportsDestinationSchema,
  type AssessmentReportsDestination,
} from "./assessment-reports-destination.js";
import { delegationSchema, type Delegation } from "./delegation.js";
import { roleSchema, type Role } from "./role.js";
import { scopeSchema, type Scope } from "./scope.js";
import {
  statusAwsAuditManagerAssessmentsApiSchema,
  type StatusAwsAuditManagerAssessmentsApi,
} from "./status-aws-audit-manager-assessments-api.js";

export type AssessmentMetadata = {
  /** The name of the assessment. */
  name?: string;
  /** The unique identifier for the assessment. */
  id?: string;
  /** The description of the assessment. */
  description?: string;
  /** The name of the compliance standard that's related to the assessment, such as PCI-DSS. */
  complianceType?: string;
  /** The overall status of the assessment. */
  status?: StatusAwsAuditManagerAssessmentsApi;
  assessmentReportsDestination?: AssessmentReportsDestination;
  scope?: Scope;
  /** The roles that are associated with the assessment. */
  roles?: Role[];
  /** The delegations that are associated with the assessment. */
  delegations?: Delegation[];
  /** Specifies when the assessment was created. */
  creationTime?: Date;
  /** The time of the most recent update. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentMetadataSchema: Schema<AssessmentMetadata> = s.object<AssessmentMetadata>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    description: s.optional(s.string()),
    complianceType: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsAuditManagerAssessmentsApiSchema)),
    assessmentReportsDestination: s.optional(s.lazy(() => assessmentReportsDestinationSchema)),
    scope: s.optional(s.lazy(() => scopeSchema)),
    roles: s.optional(s.array(s.lazy(() => roleSchema))),
    delegations: s.optional(s.array(s.lazy(() => delegationSchema))),
    creationTime: s.optional(s.dateTime()),
    lastUpdated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
