import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the assessment report. */
export const StatusAssessmentReportMetadata = {
  Complete: "COMPLETE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type StatusAssessmentReportMetadata =
  | (typeof StatusAssessmentReportMetadata)[keyof typeof StatusAssessmentReportMetadata]
  | (string & {});

export const statusAssessmentReportMetadataSchema: EnumSchema<StatusAssessmentReportMetadata> =
  s.enumOf<StatusAssessmentReportMetadata>(StatusAssessmentReportMetadata);
