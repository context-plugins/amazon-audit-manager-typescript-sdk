import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the control set that's being updated. */
export const StatusAssessmentsControlSetsStatusRequest = {
  Active: "ACTIVE",
  UnderReview: "UNDER_REVIEW",
  Reviewed: "REVIEWED",
} as const;
export type StatusAssessmentsControlSetsStatusRequest =
  | (typeof StatusAssessmentsControlSetsStatusRequest)[keyof typeof StatusAssessmentsControlSetsStatusRequest]
  | (string & {});

export const statusAssessmentsControlSetsStatusRequestSchema: EnumSchema<StatusAssessmentsControlSetsStatusRequest> =
  s.enumOf<StatusAssessmentsControlSetsStatusRequest>(StatusAssessmentsControlSetsStatusRequest);
