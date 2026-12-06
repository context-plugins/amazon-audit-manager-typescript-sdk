import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import {
  requestTypeAssessmentFrameworkShareRequestsRequestSchema,
  type RequestTypeAssessmentFrameworkShareRequestsRequest,
} from "./request-type-assessment-framework-share-requests-request.js";

export type AssessmentFrameworkShareRequestsRequest = {
  /** Specifies whether the share request is a sent request or a received request. */
  requestType: RequestTypeAssessmentFrameworkShareRequestsRequest;
  /** Specifies the update action for the share request. */
  action: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworkShareRequestsRequestSchema: Schema<AssessmentFrameworkShareRequestsRequest> =
  s.object<AssessmentFrameworkShareRequestsRequest>(
    {
      requestType: requestTypeAssessmentFrameworkShareRequestsRequestSchema,
      action: actionSchema,
    },
    { additionalProperties: s.json() },
  );
