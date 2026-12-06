import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentSchema, type Assessment } from "./assessment.js";
import { roleSchema, type Role } from "./role.js";

export type GetAssessmentResponse = {
  assessment?: Assessment;
  userRole?: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssessmentResponseSchema: Schema<GetAssessmentResponse> = s.object<GetAssessmentResponse>(
  {
    assessment: s.optional(s.lazy(() => assessmentSchema)),
    userRole: s.optional(s.lazy(() => roleSchema)),
  },
  { additionalProperties: s.json() },
);
