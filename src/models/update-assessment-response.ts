import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentSchema, type Assessment } from "./assessment.js";

export type UpdateAssessmentResponse = {
  assessment?: Assessment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssessmentResponseSchema: Schema<UpdateAssessmentResponse> =
  s.object<UpdateAssessmentResponse>(
    {
      assessment: s.optional(s.lazy(() => assessmentSchema)),
    },
    { additionalProperties: s.json() },
  );
