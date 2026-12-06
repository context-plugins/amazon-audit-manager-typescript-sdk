import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentsReportsRequest = {
  /** The name of the new assessment report. */
  name: string;
  /** The description of the assessment report. */
  description?: string;
  /**
   * A SQL statement that represents an evidence finder query. Provide this parameter when you want
   * to generate an assessment report from the results of an evidence finder search query. When you
   * use this parameter, Audit Manager generates a one-time report using only the evidence from the
   * query output. This report does not include any assessment evidence that was manually added to a
   * report using the console, or associated with a report using the API. To use this parameter, the
   * enablementStatus of evidence finder must be ENABLED. For examples and help resolving
   * queryStatement validation exceptions,
   */
  queryStatement?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsReportsRequestSchema: Schema<AssessmentsReportsRequest> =
  s.object<AssessmentsReportsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      queryStatement: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
