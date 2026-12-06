import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteDelegationByAssessmentErrorSchema,
  type BatchDeleteDelegationByAssessmentError,
} from "./batch-delete-delegation-by-assessment-error.js";

export type BatchDeleteDelegationByAssessmentResponse = {
  /** A list of errors that the BatchDeleteDelegationByAssessment API returned. */
  errors?: BatchDeleteDelegationByAssessmentError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDelegationByAssessmentResponseSchema: Schema<BatchDeleteDelegationByAssessmentResponse> =
  s.object<BatchDeleteDelegationByAssessmentResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchDeleteDelegationByAssessmentErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
