import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createDelegationRequestSchema, type CreateDelegationRequest } from "./create-delegation-request.js";

export type BatchCreateDelegationByAssessmentError = {
  createDelegationRequest?: CreateDelegationRequest;
  /** The error code that the BatchCreateDelegationByAssessment API returned. */
  errorCode?: string;
  /** The error message that the BatchCreateDelegationByAssessment API returned. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateDelegationByAssessmentErrorSchema: Schema<BatchCreateDelegationByAssessmentError> =
  s.object<BatchCreateDelegationByAssessmentError>(
    {
      createDelegationRequest: s.optional(s.lazy(() => createDelegationRequestSchema)),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
