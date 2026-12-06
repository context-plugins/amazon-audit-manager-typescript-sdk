import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentsDisassociateFromAssessmentReportRequest = {
  /** The unique identifier for the folder that the evidence is stored in. */
  evidenceFolderId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsDisassociateFromAssessmentReportRequestSchema: Schema<AssessmentsDisassociateFromAssessmentReportRequest> =
  s.object<AssessmentsDisassociateFromAssessmentReportRequest>(
    {
      evidenceFolderId: s.string(),
    },
    { additionalProperties: s.json() },
  );
