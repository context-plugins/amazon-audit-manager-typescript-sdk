import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateDelegationByAssessmentErrorSchema,
  type BatchCreateDelegationByAssessmentError,
} from "./batch-create-delegation-by-assessment-error.js";
import { delegationSchema, type Delegation } from "./delegation.js";

export type BatchCreateDelegationByAssessmentResponse = {
  /** The delegations that are associated with the assessment. */
  delegations?: Delegation[];
  /** A list of errors that the BatchCreateDelegationByAssessment API returned. */
  errors?: BatchCreateDelegationByAssessmentError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateDelegationByAssessmentResponseSchema: Schema<BatchCreateDelegationByAssessmentResponse> =
  s.object<BatchCreateDelegationByAssessmentResponse>(
    {
      delegations: s.optional(s.array(s.lazy(() => delegationSchema))),
      errors: s.optional(s.array(s.lazy(() => batchCreateDelegationByAssessmentErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
