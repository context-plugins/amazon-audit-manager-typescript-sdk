import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightsSchema, type Insights } from "./insights.js";

export type GetInsightsResponse = {
  insights?: Insights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInsightsResponseSchema: Schema<GetInsightsResponse> = s.object<GetInsightsResponse>(
  {
    insights: s.optional(s.lazy(() => insightsSchema)),
  },
  { additionalProperties: s.json() },
);
