import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvidenceInsights = {
  /**
   * The number of compliance check evidence that Audit Manager classified as non-compliant. This
   * includes evidence that was collected from Security Hub CSPM with a Fail ruling, or collected
   * from Config with a Non-compliant ruling.
   */
  noncompliantEvidenceCount?: number;
  /**
   * The number of compliance check evidence that Audit Manager classified as compliant. This
   * includes evidence that was collected from Security Hub CSPM with a Pass ruling, or collected
   * from Config with a Compliant ruling.
   */
  compliantEvidenceCount?: number;
  /**
   * The number of evidence that a compliance check ruling isn't available for. Evidence is
   * inconclusive when the associated control uses Security Hub CSPM or Config as a data source but
   * you didn't enable those services. This is also the case when a control uses a data source that
   * doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). If
   * evidence has a compliance check status of not applicable in the console, it's classified as
   * inconclusive in EvidenceInsights data.
   */
  inconclusiveEvidenceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evidenceInsightsSchema: Schema<EvidenceInsights> = s.object<EvidenceInsights>(
  {
    noncompliantEvidenceCount: s.optional(s.int()),
    compliantEvidenceCount: s.optional(s.int()),
    inconclusiveEvidenceCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
