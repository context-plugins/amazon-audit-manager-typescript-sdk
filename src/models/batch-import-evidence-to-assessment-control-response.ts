import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchImportEvidenceToAssessmentControlErrorSchema,
  type BatchImportEvidenceToAssessmentControlError,
} from "./batch-import-evidence-to-assessment-control-error.js";

export type BatchImportEvidenceToAssessmentControlResponse = {
  /** A list of errors that the BatchImportEvidenceToAssessmentControl API returned. */
  errors?: BatchImportEvidenceToAssessmentControlError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchImportEvidenceToAssessmentControlResponseSchema: Schema<BatchImportEvidenceToAssessmentControlResponse> =
  s.object<BatchImportEvidenceToAssessmentControlResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchImportEvidenceToAssessmentControlErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
