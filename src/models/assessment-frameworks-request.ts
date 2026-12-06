import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createAssessmentFrameworkControlSetSchema,
  type CreateAssessmentFrameworkControlSet,
} from "./create-assessment-framework-control-set.js";

export type AssessmentFrameworksRequest = {
  /** The name of the new custom framework. */
  name: string;
  /** An optional description for the new custom framework. */
  description?: string;
  /** The compliance type that the new custom framework supports, such as CIS or HIPAA. */
  complianceType?: string;
  /**
   * The control sets that are associated with the framework. The Controls object returns a partial
   * response when called through Framework APIs. For a complete Controls object, use GetControl.
   */
  controlSets: CreateAssessmentFrameworkControlSet[];
  /** The tags that are associated with the framework. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworksRequestSchema: Schema<AssessmentFrameworksRequest> =
  s.object<AssessmentFrameworksRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      complianceType: s.optional(s.string()),
      controlSets: s.array(s.lazy(() => createAssessmentFrameworkControlSetSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
