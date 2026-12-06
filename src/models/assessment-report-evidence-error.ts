import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentReportEvidenceError = {
  /** The identifier for the evidence. */
  evidenceId?: string;
  /** The error code that was returned. */
  errorCode?: string;
  /** The error message that was returned. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentReportEvidenceErrorSchema: Schema<AssessmentReportEvidenceError> =
  s.object<AssessmentReportEvidenceError>(
    {
      evidenceId: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
