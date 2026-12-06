import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsAuditManagerReportsApiSchema,
  type StatusAwsAuditManagerReportsApi,
} from "./status-aws-audit-manager-reports-api.js";

export type AssessmentReport = {
  /** The unique identifier for the assessment report. */
  id?: string;
  /** The name that's given to the assessment report. */
  name?: string;
  /** The description of the specified assessment report. */
  description?: string;
  /** The identifier for the specified Amazon Web Services account. */
  awsAccountId?: string;
  /** The identifier for the specified assessment. */
  assessmentId?: string;
  /** The name of the associated assessment. */
  assessmentName?: string;
  /** The name of the user who created the assessment report. */
  author?: string;
  /** The current status of the specified assessment report. */
  status?: StatusAwsAuditManagerReportsApi;
  /** Specifies when the assessment report was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentReportSchema: Schema<AssessmentReport> = s.object<AssessmentReport>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    assessmentId: s.optional(s.string()),
    assessmentName: s.optional(s.string()),
    author: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsAuditManagerReportsApiSchema)),
    creationTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
