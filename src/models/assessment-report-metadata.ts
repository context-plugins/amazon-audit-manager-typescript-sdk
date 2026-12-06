import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAssessmentReportMetadataSchema,
  type StatusAssessmentReportMetadata,
} from "./status-assessment-report-metadata.js";

export type AssessmentReportMetadata = {
  /** The unique identifier for the assessment report. */
  id?: string;
  /** The name of the assessment report. */
  name?: string;
  /** The description of the assessment report. */
  description?: string;
  /** The unique identifier for the associated assessment. */
  assessmentId?: string;
  /** The name of the associated assessment. */
  assessmentName?: string;
  /** The name of the user who created the assessment report. */
  author?: string;
  /** The current status of the assessment report. */
  status?: StatusAssessmentReportMetadata;
  /** Specifies when the assessment report was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentReportMetadataSchema: Schema<AssessmentReportMetadata> =
  s.object<AssessmentReportMetadata>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      assessmentId: s.optional(s.string()),
      assessmentName: s.optional(s.string()),
      author: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAssessmentReportMetadataSchema)),
      creationTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
