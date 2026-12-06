import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteDelegationByAssessmentError = {
  /** The identifier for the delegation. */
  delegationId?: string;
  /** The error code that the BatchDeleteDelegationByAssessment API returned. */
  errorCode?: string;
  /** The error message that the BatchDeleteDelegationByAssessment API returned. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDelegationByAssessmentErrorSchema: Schema<BatchDeleteDelegationByAssessmentError> =
  s.object<BatchDeleteDelegationByAssessmentError>(
    {
      delegationId: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
