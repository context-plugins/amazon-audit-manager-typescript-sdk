import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createDelegationRequestSchema, type CreateDelegationRequest } from "./create-delegation-request.js";

export type AssessmentsDelegationsRequest = {
  /** The API request to batch create delegations in Audit Manager. */
  createDelegationRequests: CreateDelegationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsDelegationsRequestSchema: Schema<AssessmentsDelegationsRequest> =
  s.object<AssessmentsDelegationsRequest>(
    {
      createDelegationRequests: s.array(s.lazy(() => createDelegationRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
