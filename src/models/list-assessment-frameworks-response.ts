import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentFrameworkMetadataSchema,
  type AssessmentFrameworkMetadata,
} from "./assessment-framework-metadata.js";

export type ListAssessmentFrameworksResponse = {
  /** A list of metadata that the ListAssessmentFrameworks API returns for each framework. */
  frameworkMetadataList?: AssessmentFrameworkMetadata[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentFrameworksResponseSchema: Schema<ListAssessmentFrameworksResponse> =
  s.object<ListAssessmentFrameworksResponse>(
    {
      frameworkMetadataList: s.optional(s.array(s.lazy(() => assessmentFrameworkMetadataSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
