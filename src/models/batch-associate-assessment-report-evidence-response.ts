import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportEvidenceErrorSchema,
  type AssessmentReportEvidenceError,
} from "./assessment-report-evidence-error.js";

export type BatchAssociateAssessmentReportEvidenceResponse = {
  /** The list of evidence identifiers. */
  evidenceIds?: string[];
  /** A list of errors that the BatchAssociateAssessmentReportEvidence API returned. */
  errors?: AssessmentReportEvidenceError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateAssessmentReportEvidenceResponseSchema: Schema<BatchAssociateAssessmentReportEvidenceResponse> =
  s.object<BatchAssociateAssessmentReportEvidenceResponse>(
    {
      evidenceIds: s.optional(s.array(s.string())),
      errors: s.optional(s.array(s.lazy(() => assessmentReportEvidenceErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
