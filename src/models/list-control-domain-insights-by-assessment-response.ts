import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlDomainInsightsSchema, type ControlDomainInsights } from "./control-domain-insights.js";

export type ListControlDomainInsightsByAssessmentResponse = {
  /**
   * The control domain analytics data that the ListControlDomainInsightsByAssessment API returned.
   */
  controlDomainInsights?: ControlDomainInsights[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listControlDomainInsightsByAssessmentResponseSchema: Schema<ListControlDomainInsightsByAssessmentResponse> =
  s.object<ListControlDomainInsightsByAssessmentResponse>(
    {
      controlDomainInsights: s.optional(s.array(s.lazy(() => controlDomainInsightsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
