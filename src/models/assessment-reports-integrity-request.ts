import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentReportsIntegrityRequest = {
  /** The relative path of the Amazon S3 bucket that the assessment report is stored in. */
  s3RelativePath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentReportsIntegrityRequestSchema: Schema<AssessmentReportsIntegrityRequest> =
  s.object<AssessmentReportsIntegrityRequest>(
    {
      s3RelativePath: s.string(),
    },
    { additionalProperties: s.json() },
  );
