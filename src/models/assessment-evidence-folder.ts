import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentEvidenceFolder = {
  /** The name of the evidence folder. */
  name?: string;
  /** The date when the first evidence was added to the evidence folder. */
  date?: Date;
  /** The identifier for the assessment. */
  assessmentId?: string;
  /** The identifier for the control set. */
  controlSetId?: string;
  /** The unique identifier for the control. */
  controlId?: string;
  /** The identifier for the folder that the evidence is stored in. */
  id?: string;
  /** The Amazon Web Services service that the evidence was collected from. */
  dataSource?: string;
  /** The name of the user who created the evidence folder. */
  author?: string;
  /** The total amount of evidence in the evidence folder. */
  totalEvidence?: number;
  /** The total count of evidence that's included in the assessment report. */
  assessmentReportSelectionCount?: number;
  /** The name of the control. */
  controlName?: string;
  /** The amount of evidence that's included in the evidence folder. */
  evidenceResourcesIncludedCount?: number;
  /**
   * The number of evidence that falls under the configuration data category. This evidence is
   * collected from configuration snapshots of other Amazon Web Services services such as Amazon
   * EC2, Amazon S3, or IAM.
   */
  evidenceByTypeConfigurationDataCount?: number;
  /**
   * The number of evidence that falls under the manual category. This evidence is imported
   * manually.
   */
  evidenceByTypeManualCount?: number;
  /**
   * The number of evidence that falls under the compliance check category. This evidence is
   * collected from Config or Security Hub CSPM.
   */
  evidenceByTypeComplianceCheckCount?: number;
  /**
   * The total number of issues that were reported directly from Security Hub CSPM, Config, or both.
   */
  evidenceByTypeComplianceCheckIssuesCount?: number;
  /**
   * The number of evidence that falls under the user activity category. This evidence is collected
   * from CloudTrail logs.
   */
  evidenceByTypeUserActivityCount?: number;
  /**
   * The total number of Amazon Web Services resources that were assessed to generate the evidence.
   */
  evidenceAwsServiceSourceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentEvidenceFolderSchema: Schema<AssessmentEvidenceFolder> =
  s.object<AssessmentEvidenceFolder>(
    {
      name: s.optional(s.string()),
      date: s.optional(s.dateTime()),
      assessmentId: s.optional(s.string()),
      controlSetId: s.optional(s.string()),
      controlId: s.optional(s.string()),
      id: s.optional(s.string()),
      dataSource: s.optional(s.string()),
      author: s.optional(s.string()),
      totalEvidence: s.optional(s.int()),
      assessmentReportSelectionCount: s.optional(s.int()),
      controlName: s.optional(s.string()),
      evidenceResourcesIncludedCount: s.optional(s.int()),
      evidenceByTypeConfigurationDataCount: s.optional(s.int()),
      evidenceByTypeManualCount: s.optional(s.int()),
      evidenceByTypeComplianceCheckCount: s.optional(s.int()),
      evidenceByTypeComplianceCheckIssuesCount: s.optional(s.int()),
      evidenceByTypeUserActivityCount: s.optional(s.int()),
      evidenceAwsServiceSourceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
