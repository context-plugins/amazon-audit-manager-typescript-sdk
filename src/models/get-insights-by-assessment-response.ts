import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightsByAssessmentSchema, type InsightsByAssessment } from "./insights-by-assessment.js";

export type GetInsightsByAssessmentResponse = {
  insights?: InsightsByAssessment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInsightsByAssessmentResponseSchema: Schema<GetInsightsByAssessmentResponse> =
  s.object<GetInsightsByAssessmentResponse>(
    {
      insights: s.optional(s.lazy(() => insightsByAssessmentSchema)),
    },
    { additionalProperties: s.json() },
  );
