import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEvidenceFileUploadUrlResponse = {
  /** The name of the uploaded manual evidence file that the presigned URL was generated for. */
  evidenceFileName?: string;
  /** The presigned URL that was generated. */
  uploadUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvidenceFileUploadUrlResponseSchema: Schema<GetEvidenceFileUploadUrlResponse> =
  s.object<GetEvidenceFileUploadUrlResponse>(
    {
      evidenceFileName: s.optional(s.string()),
      uploadUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
