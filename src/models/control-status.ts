import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the control. */
export const ControlStatus = {
  UnderReview: "UNDER_REVIEW",
  Reviewed: "REVIEWED",
  Inactive: "INACTIVE",
} as const;
export type ControlStatus = (typeof ControlStatus)[keyof typeof ControlStatus] | (string & {});

export const controlStatusSchema: EnumSchema<ControlStatus> = s.enumOf<ControlStatus>(ControlStatus);
