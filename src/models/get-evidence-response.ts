import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evidenceSchema, type Evidence } from "./evidence.js";

export type GetEvidenceResponse = {
  evidence?: Evidence;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvidenceResponseSchema: Schema<GetEvidenceResponse> = s.object<GetEvidenceResponse>(
  {
    evidence: s.optional(s.lazy(() => evidenceSchema)),
  },
  { additionalProperties: s.json() },
);
