import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Insights = {
  /** The number of active assessments in Audit Manager. */
  activeAssessmentsCount?: number;
  /**
   * The number of compliance check evidence that Audit Manager classified as non-compliant on the
   * lastUpdated date. This includes evidence that was collected from Security Hub CSPM with a Fail
   * ruling, or collected from Config with a Non-compliant ruling.
   */
  noncompliantEvidenceCount?: number;
  /**
   * The number of compliance check evidence that Audit Manager classified as compliant on the
   * lastUpdated date. This includes evidence that was collected from Security Hub CSPM with a Pass
   * ruling, or collected from Config with a Compliant ruling.
   */
  compliantEvidenceCount?: number;
  /**
   * The number of evidence without a compliance check ruling. Evidence is inconclusive when the
   * associated control uses Security Hub CSPM or Config as a data source but you didn't enable
   * those services. This is also the case when a control uses a data source that doesn’t support
   * compliance checks (for example: manual evidence, API calls, or CloudTrail). If evidence has a
   * compliance check status of not applicable, it's classed as inconclusive in Insights data.
   */
  inconclusiveEvidenceCount?: number;
  /**
   * The number of assessment controls that collected non-compliant evidence on the lastUpdated
   * date.
   */
  assessmentControlsCountByNoncompliantEvidence?: number;
  /** The total number of controls across all active assessments. */
  totalAssessmentControlsCount?: number;
  /** The time when the cross-assessment insights were last updated. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightsSchema: Schema<Insights> = s.object<Insights>(
  {
    activeAssessmentsCount: s.optional(s.int()),
    noncompliantEvidenceCount: s.optional(s.int()),
    compliantEvidenceCount: s.optional(s.int()),
    inconclusiveEvidenceCount: s.optional(s.int()),
    assessmentControlsCountByNoncompliantEvidence: s.optional(s.int()),
    totalAssessmentControlsCount: s.optional(s.int()),
    lastUpdated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
