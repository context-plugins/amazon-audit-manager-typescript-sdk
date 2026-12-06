import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the share request is a sent request or a received request. */
export const RequestTypeAssessmentFrameworkShareRequestsRequest = {
  Sent: "SENT",
  Received: "RECEIVED",
} as const;
export type RequestTypeAssessmentFrameworkShareRequestsRequest =
  | (typeof RequestTypeAssessmentFrameworkShareRequestsRequest)[keyof typeof RequestTypeAssessmentFrameworkShareRequestsRequest]
  | (string & {});

export const requestTypeAssessmentFrameworkShareRequestsRequestSchema: EnumSchema<RequestTypeAssessmentFrameworkShareRequestsRequest> =
  s.enumOf<RequestTypeAssessmentFrameworkShareRequestsRequest>(
    RequestTypeAssessmentFrameworkShareRequestsRequest,
  );
