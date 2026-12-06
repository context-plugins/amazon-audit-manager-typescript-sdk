import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  controlInsightsMetadataByAssessmentItemSchema,
  type ControlInsightsMetadataByAssessmentItem,
} from "./control-insights-metadata-by-assessment-item.js";

export type ListAssessmentControlInsightsByControlDomainResponse = {
  /**
   * The assessment control analytics data that the ListAssessmentControlInsightsByControlDomain API
   * returned.
   */
  controlInsightsByAssessment?: ControlInsightsMetadataByAssessmentItem[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentControlInsightsByControlDomainResponseSchema: Schema<ListAssessmentControlInsightsByControlDomainResponse> =
  s.object<ListAssessmentControlInsightsByControlDomainResponse>(
    {
      controlInsightsByAssessment: s.optional(
        s.array(s.lazy(() => controlInsightsMetadataByAssessmentItemSchema)),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
