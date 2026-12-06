import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentControlSetSchema, type AssessmentControlSet } from "./assessment-control-set.js";

export type UpdateAssessmentControlSetStatusResponse = {
  controlSet?: AssessmentControlSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssessmentControlSetStatusResponseSchema: Schema<UpdateAssessmentControlSetStatusResponse> =
  s.object<UpdateAssessmentControlSetStatusResponse>(
    {
      controlSet: s.optional(s.lazy(() => assessmentControlSetSchema)),
    },
    { additionalProperties: s.json() },
  );
