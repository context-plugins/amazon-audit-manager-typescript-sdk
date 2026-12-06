import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentFrameworkShareRequestSchema,
  type AssessmentFrameworkShareRequest,
} from "./assessment-framework-share-request.js";

export type ListAssessmentFrameworkShareRequestsResponse = {
  /** The list of share requests that the ListAssessmentFrameworkShareRequests API returned. */
  assessmentFrameworkShareRequests?: AssessmentFrameworkShareRequest[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentFrameworkShareRequestsResponseSchema: Schema<ListAssessmentFrameworkShareRequestsResponse> =
  s.object<ListAssessmentFrameworkShareRequestsResponse>(
    {
      assessmentFrameworkShareRequests: s.optional(
        s.array(s.lazy(() => assessmentFrameworkShareRequestSchema)),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
