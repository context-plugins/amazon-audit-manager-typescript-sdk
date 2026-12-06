import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightsByAssessment = {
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
   * The amount of evidence without a compliance check ruling. Evidence is inconclusive if the
   * associated control uses Security Hub CSPM or Config as a data source and you didn't enable
   * those services. This is also the case if a control uses a data source that doesn’t support
   * compliance checks (for example, manual evidence, API calls, or CloudTrail). If evidence has a
   * compliance check status of not applicable, it's classified as inconclusive in
   * InsightsByAssessment data.
   */
  inconclusiveEvidenceCount?: number;
  /**
   * The number of assessment controls that collected non-compliant evidence on the lastUpdated
   * date.
   */
  assessmentControlsCountByNoncompliantEvidence?: number;
  /** The total number of controls in the assessment. */
  totalAssessmentControlsCount?: number;
  /** The time when the assessment insights were last updated. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightsByAssessmentSchema: Schema<InsightsByAssessment> = s.object<InsightsByAssessment>(
  {
    noncompliantEvidenceCount: s.optional(s.int()),
    compliantEvidenceCount: s.optional(s.int()),
    inconclusiveEvidenceCount: s.optional(s.int()),
    assessmentControlsCountByNoncompliantEvidence: s.optional(s.int()),
    totalAssessmentControlsCount: s.optional(s.int()),
    lastUpdated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
