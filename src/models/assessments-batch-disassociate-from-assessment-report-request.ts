import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentsBatchDisassociateFromAssessmentReportRequest = {
  /** The identifier for the folder that the evidence is stored in. */
  evidenceFolderId: string;
  /** The list of evidence identifiers. */
  evidenceIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsBatchDisassociateFromAssessmentReportRequestSchema: Schema<AssessmentsBatchDisassociateFromAssessmentReportRequest> =
  s.object<AssessmentsBatchDisassociateFromAssessmentReportRequest>(
    {
      evidenceFolderId: s.string(),
      evidenceIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
