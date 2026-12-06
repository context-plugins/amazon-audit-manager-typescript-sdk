import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  controlInsightsMetadataItemSchema,
  type ControlInsightsMetadataItem,
} from "./control-insights-metadata-item.js";

export type ListControlInsightsByControlDomainResponse = {
  /** The control analytics data that the ListControlInsightsByControlDomain API returned. */
  controlInsightsMetadata?: ControlInsightsMetadataItem[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listControlInsightsByControlDomainResponseSchema: Schema<ListControlInsightsByControlDomainResponse> =
  s.object<ListControlInsightsByControlDomainResponse>(
    {
      controlInsightsMetadata: s.optional(s.array(s.lazy(() => controlInsightsMetadataItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
