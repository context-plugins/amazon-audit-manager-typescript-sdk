import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentMetadataItemSchema, type AssessmentMetadataItem } from "./assessment-metadata-item.js";

export type ListAssessmentsResponse = {
  /** The metadata that the ListAssessments API returns for each assessment. */
  assessmentMetadata?: AssessmentMetadataItem[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentsResponseSchema: Schema<ListAssessmentsResponse> =
  s.object<ListAssessmentsResponse>(
    {
      assessmentMetadata: s.optional(s.array(s.lazy(() => assessmentMetadataItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
