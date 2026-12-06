import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evidenceInsightsSchema, type EvidenceInsights } from "./evidence-insights.js";

export type ControlDomainInsights = {
  /** The name of the control domain. */
  name?: string;
  /**
   * The unique identifier for the control domain. Audit Manager supports the control domains that
   * are provided by Amazon Web Services Control Catalog. For information about how to find a list
   * of available control domains, see ListDomains in the Amazon Web Services Control Catalog API
   * Reference.
   */
  id?: string;
  /**
   * The number of controls in the control domain that collected non-compliant evidence on the
   * lastUpdated date.
   */
  controlsCountByNoncompliantEvidence?: number;
  /** The total number of controls in the control domain. */
  totalControlsCount?: number;
  evidenceInsights?: EvidenceInsights;
  /** The time when the control domain insights were last updated. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlDomainInsightsSchema: Schema<ControlDomainInsights> = s.object<ControlDomainInsights>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    controlsCountByNoncompliantEvidence: s.optional(s.int()),
    totalControlsCount: s.optional(s.int()),
    evidenceInsights: s.optional(s.lazy(() => evidenceInsightsSchema)),
    lastUpdated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
