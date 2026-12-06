import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evidenceSchema, type Evidence } from "./evidence.js";

export type GetEvidenceByEvidenceFolderResponse = {
  /** The list of evidence that the GetEvidenceByEvidenceFolder API returned. */
  evidence?: Evidence[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvidenceByEvidenceFolderResponseSchema: Schema<GetEvidenceByEvidenceFolderResponse> =
  s.object<GetEvidenceByEvidenceFolderResponse>(
    {
      evidence: s.optional(s.array(s.lazy(() => evidenceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
