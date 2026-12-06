import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evidenceInsightsSchema, type EvidenceInsights } from "./evidence-insights.js";

export type ControlInsightsMetadataByAssessmentItem = {
  /** The name of the assessment control. */
  name?: string;
  /** The unique identifier for the assessment control. */
  id?: string;
  evidenceInsights?: EvidenceInsights;
  /** The name of the control set that the assessment control belongs to. */
  controlSetName?: string;
  /** The time when the assessment control insights were last updated. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlInsightsMetadataByAssessmentItemSchema: Schema<ControlInsightsMetadataByAssessmentItem> =
  s.object<ControlInsightsMetadataByAssessmentItem>(
    {
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      evidenceInsights: s.optional(s.lazy(() => evidenceInsightsSchema)),
      controlSetName: s.optional(s.string()),
      lastUpdated: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
