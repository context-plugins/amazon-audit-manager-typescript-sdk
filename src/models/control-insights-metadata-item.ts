import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evidenceInsightsSchema, type EvidenceInsights } from "./evidence-insights.js";

export type ControlInsightsMetadataItem = {
  /** The name of the control. */
  name?: string;
  /** The unique identifier for the control. */
  id?: string;
  evidenceInsights?: EvidenceInsights;
  /** The time when the control insights were last updated. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlInsightsMetadataItemSchema: Schema<ControlInsightsMetadataItem> =
  s.object<ControlInsightsMetadataItem>(
    {
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      evidenceInsights: s.optional(s.lazy(() => evidenceInsightsSchema)),
      lastUpdated: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
