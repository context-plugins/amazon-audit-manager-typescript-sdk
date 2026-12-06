import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportMetadataSchema,
  type AssessmentReportMetadata,
} from "./assessment-report-metadata.js";

export type ListAssessmentReportsResponse = {
  /** The list of assessment reports that the ListAssessmentReports API returned. */
  assessmentReports?: AssessmentReportMetadata[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentReportsResponseSchema: Schema<ListAssessmentReportsResponse> =
  s.object<ListAssessmentReportsResponse>(
    {
      assessmentReports: s.optional(s.array(s.lazy(() => assessmentReportMetadataSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
