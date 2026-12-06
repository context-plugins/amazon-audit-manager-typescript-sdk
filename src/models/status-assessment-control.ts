import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the control. */
export const StatusAssessmentControl = {
  UnderReview: "UNDER_REVIEW",
  Reviewed: "REVIEWED",
  Inactive: "INACTIVE",
} as const;
export type StatusAssessmentControl =
  | (typeof StatusAssessmentControl)[keyof typeof StatusAssessmentControl]
  | (string & {});

export const statusAssessmentControlSchema: EnumSchema<StatusAssessmentControl> =
  s.enumOf<StatusAssessmentControl>(StatusAssessmentControl);
