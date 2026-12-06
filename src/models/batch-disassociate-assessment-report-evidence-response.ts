import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportEvidenceErrorSchema,
  type AssessmentReportEvidenceError,
} from "./assessment-report-evidence-error.js";

export type BatchDisassociateAssessmentReportEvidenceResponse = {
  /** The identifier for the evidence. */
  evidenceIds?: string[];
  /** A list of errors that the BatchDisassociateAssessmentReportEvidence API returned. */
  errors?: AssessmentReportEvidenceError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateAssessmentReportEvidenceResponseSchema: Schema<BatchDisassociateAssessmentReportEvidenceResponse> =
  s.object<BatchDisassociateAssessmentReportEvidenceResponse>(
    {
      evidenceIds: s.optional(s.array(s.string())),
      errors: s.optional(s.array(s.lazy(() => assessmentReportEvidenceErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
