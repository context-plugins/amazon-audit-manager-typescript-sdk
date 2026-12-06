import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentFrameworkSchema, type AssessmentFramework } from "./assessment-framework.js";
import { assessmentMetadataSchema, type AssessmentMetadata } from "./assessment-metadata.js";
import { awsAccountSchema, type AwsAccount } from "./aws-account.js";

export type Assessment = {
  /** The Amazon Resource Name (ARN) of the assessment. */
  arn?: string;
  awsAccount?: AwsAccount;
  metadata?: AssessmentMetadata;
  framework?: AssessmentFramework;
  /** The tags that are associated with the assessment. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentSchema: Schema<Assessment> = s.object<Assessment>(
  {
    arn: s.optional(s.string()),
    awsAccount: s.optional(s.lazy(() => awsAccountSchema)),
    metadata: s.optional(s.lazy(() => assessmentMetadataSchema)),
    framework: s.optional(s.lazy(() => assessmentFrameworkSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
