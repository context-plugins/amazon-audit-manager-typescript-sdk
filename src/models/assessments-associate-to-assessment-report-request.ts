import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentsAssociateToAssessmentReportRequest = {
  /** The identifier for the folder that the evidence is stored in. */
  evidenceFolderId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsAssociateToAssessmentReportRequestSchema: Schema<AssessmentsAssociateToAssessmentReportRequest> =
  s.object<AssessmentsAssociateToAssessmentReportRequest>(
    {
      evidenceFolderId: s.string(),
    },
    { additionalProperties: s.json() },
  );
