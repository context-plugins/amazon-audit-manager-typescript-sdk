import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentReportSchema, type AssessmentReport } from "./assessment-report.js";

export type CreateAssessmentReportResponse = {
  assessmentReport?: AssessmentReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentReportResponseSchema: Schema<CreateAssessmentReportResponse> =
  s.object<CreateAssessmentReportResponse>(
    {
      assessmentReport: s.optional(s.lazy(() => assessmentReportSchema)),
    },
    { additionalProperties: s.json() },
  );
