import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAssessmentsControlSetsStatusRequestSchema,
  type StatusAssessmentsControlSetsStatusRequest,
} from "./status-assessments-control-sets-status-request.js";

export type AssessmentsControlSetsStatusRequest = {
  /** The status of the control set that's being updated. */
  status: StatusAssessmentsControlSetsStatusRequest;
  /** The comment that's related to the status update. */
  comment: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsControlSetsStatusRequestSchema: Schema<AssessmentsControlSetsStatusRequest> =
  s.object<AssessmentsControlSetsStatusRequest>(
    {
      status: statusAssessmentsControlSetsStatusRequestSchema,
      comment: s.string(),
    },
    { additionalProperties: s.json() },
  );
