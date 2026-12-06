import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateAssessmentFrameworkControlSetSchema,
  type UpdateAssessmentFrameworkControlSet,
} from "./update-assessment-framework-control-set.js";

export type AssessmentFrameworksRequestUpdateAssessmentFramework = {
  /** The name of the framework to be updated. */
  name: string;
  /** The description of the updated framework. */
  description?: string;
  /** The compliance type that the new custom framework supports, such as CIS or HIPAA. */
  complianceType?: string;
  /**
   * The control sets that are associated with the framework. The Controls object returns a partial
   * response when called through Framework APIs. For a complete Controls object, use GetControl.
   */
  controlSets: UpdateAssessmentFrameworkControlSet[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworksRequestUpdateAssessmentFrameworkSchema: Schema<AssessmentFrameworksRequestUpdateAssessmentFramework> =
  s.object<AssessmentFrameworksRequestUpdateAssessmentFramework>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      complianceType: s.optional(s.string()),
      controlSets: s.array(s.lazy(() => updateAssessmentFrameworkControlSetSchema)),
    },
    { additionalProperties: s.json() },
  );
