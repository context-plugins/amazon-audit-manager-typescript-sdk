import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentFrameworkShareRequestSchema,
  type AssessmentFrameworkShareRequest,
} from "./assessment-framework-share-request.js";

export type UpdateAssessmentFrameworkShareResponse = {
  assessmentFrameworkShareRequest?: AssessmentFrameworkShareRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssessmentFrameworkShareResponseSchema: Schema<UpdateAssessmentFrameworkShareResponse> =
  s.object<UpdateAssessmentFrameworkShareResponse>(
    {
      assessmentFrameworkShareRequest: s.optional(s.lazy(() => assessmentFrameworkShareRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
