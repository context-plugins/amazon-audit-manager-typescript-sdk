import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { manualEvidenceSchema, type ManualEvidence } from "./manual-evidence.js";

export type BatchImportEvidenceToAssessmentControlError = {
  manualEvidence?: ManualEvidence;
  /** The error code that the BatchImportEvidenceToAssessmentControl API returned. */
  errorCode?: string;
  /** The error message that the BatchImportEvidenceToAssessmentControl API returned. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchImportEvidenceToAssessmentControlErrorSchema: Schema<BatchImportEvidenceToAssessmentControlError> =
  s.object<BatchImportEvidenceToAssessmentControlError>(
    {
      manualEvidence: s.optional(s.lazy(() => manualEvidenceSchema)),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
