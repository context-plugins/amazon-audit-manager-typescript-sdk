import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManualEvidence = {
  /** The S3 URL of the object that's imported as manual evidence. */
  s3ResourcePath?: string;
  /** The plain text response that's entered and saved as manual evidence. */
  textResponse?: string;
  /**
   * The name of the file that's uploaded as manual evidence. This name is populated using the
   * evidenceFileName value from the GetEvidenceFileUploadUrl API response.
   */
  evidenceFileName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const manualEvidenceSchema: Schema<ManualEvidence> = s.object<ManualEvidence>(
  {
    s3ResourcePath: s.optional(s.string()),
    textResponse: s.optional(s.string()),
    evidenceFileName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
