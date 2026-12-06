import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportsDestinationSchema,
  type AssessmentReportsDestination,
} from "./assessment-reports-destination.js";
import { roleSchema, type Role } from "./role.js";
import { scopeSchema, type Scope } from "./scope.js";

export type AssessmentsRequestUpdateAssessment = {
  /** The name of the assessment to be updated. */
  assessmentName?: string;
  /** The description of the assessment. */
  assessmentDescription?: string;
  scope: Scope;
  assessmentReportsDestination?: AssessmentReportsDestination;
  /** The list of roles for the assessment. */
  roles?: Role[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsRequestUpdateAssessmentSchema: Schema<AssessmentsRequestUpdateAssessment> =
  s.object<AssessmentsRequestUpdateAssessment>(
    {
      assessmentName: s.optional(s.string()),
      assessmentDescription: s.optional(s.string()),
      scope: scopeSchema,
      assessmentReportsDestination: s.optional(s.lazy(() => assessmentReportsDestinationSchema)),
      roles: s.optional(s.array(s.lazy(() => roleSchema))),
    },
    { additionalProperties: s.json() },
  );
