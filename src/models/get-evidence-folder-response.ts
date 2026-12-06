import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentEvidenceFolderSchema,
  type AssessmentEvidenceFolder,
} from "./assessment-evidence-folder.js";

export type GetEvidenceFolderResponse = {
  evidenceFolder?: AssessmentEvidenceFolder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvidenceFolderResponseSchema: Schema<GetEvidenceFolderResponse> =
  s.object<GetEvidenceFolderResponse>(
    {
      evidenceFolder: s.optional(s.lazy(() => assessmentEvidenceFolderSchema)),
    },
    { additionalProperties: s.json() },
  );
