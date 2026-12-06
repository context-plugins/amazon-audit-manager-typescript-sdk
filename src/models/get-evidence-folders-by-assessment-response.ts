import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentEvidenceFolderSchema,
  type AssessmentEvidenceFolder,
} from "./assessment-evidence-folder.js";

export type GetEvidenceFoldersByAssessmentResponse = {
  /** The list of evidence folders that the GetEvidenceFoldersByAssessment API returned. */
  evidenceFolders?: AssessmentEvidenceFolder[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvidenceFoldersByAssessmentResponseSchema: Schema<GetEvidenceFoldersByAssessmentResponse> =
  s.object<GetEvidenceFoldersByAssessmentResponse>(
    {
      evidenceFolders: s.optional(s.array(s.lazy(() => assessmentEvidenceFolderSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
