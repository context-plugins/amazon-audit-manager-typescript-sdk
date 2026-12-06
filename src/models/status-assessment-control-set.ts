import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the control set. */
export const StatusAssessmentControlSet = {
  Active: "ACTIVE",
  UnderReview: "UNDER_REVIEW",
  Reviewed: "REVIEWED",
} as const;
export type StatusAssessmentControlSet =
  | (typeof StatusAssessmentControlSet)[keyof typeof StatusAssessmentControlSet]
  | (string & {});

export const statusAssessmentControlSetSchema: EnumSchema<StatusAssessmentControlSet> =
  s.enumOf<StatusAssessmentControlSet>(StatusAssessmentControlSet);
