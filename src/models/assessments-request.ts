import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportsDestinationSchema,
  type AssessmentReportsDestination,
} from "./assessment-reports-destination.js";
import { roleSchema, type Role } from "./role.js";
import { scopeSchema, type Scope } from "./scope.js";

export type AssessmentsRequest = {
  /** The name of the assessment to be created. */
  name: string;
  /** The optional description of the assessment to be created. */
  description?: string;
  assessmentReportsDestination: AssessmentReportsDestination;
  scope: Scope;
  /** The list of roles for the assessment. */
  roles: Role[];
  /** The identifier for the framework that the assessment will be created from. */
  frameworkId: string;
  /** The tags that are associated with the assessment. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsRequestSchema: Schema<AssessmentsRequest> = s.object<AssessmentsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    assessmentReportsDestination: assessmentReportsDestinationSchema,
    scope: scopeSchema,
    roles: s.array(s.lazy(() => roleSchema)),
    frameworkId: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
