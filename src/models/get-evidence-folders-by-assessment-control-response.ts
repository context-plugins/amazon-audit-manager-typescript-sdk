import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentEvidenceFolderSchema,
  type AssessmentEvidenceFolder,
} from "./assessment-evidence-folder.js";

export type GetEvidenceFoldersByAssessmentControlResponse = {
  /** The list of evidence folders that the GetEvidenceFoldersByAssessmentControl API returned. */
  evidenceFolders?: AssessmentEvidenceFolder[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvidenceFoldersByAssessmentControlResponseSchema: Schema<GetEvidenceFoldersByAssessmentControlResponse> =
  s.object<GetEvidenceFoldersByAssessmentControlResponse>(
    {
      evidenceFolders: s.optional(s.array(s.lazy(() => assessmentEvidenceFolderSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
