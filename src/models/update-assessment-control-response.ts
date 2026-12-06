import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentControlSchema, type AssessmentControl } from "./assessment-control.js";

export type UpdateAssessmentControlResponse = {
  control?: AssessmentControl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssessmentControlResponseSchema: Schema<UpdateAssessmentControlResponse> =
  s.object<UpdateAssessmentControlResponse>(
    {
      control: s.optional(s.lazy(() => assessmentControlSchema)),
    },
    { additionalProperties: s.json() },
  );
