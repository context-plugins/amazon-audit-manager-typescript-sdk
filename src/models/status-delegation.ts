import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the delegation. */
export const StatusDelegation = {
  InProgress: "IN_PROGRESS",
  UnderReview: "UNDER_REVIEW",
  Complete: "COMPLETE",
} as const;
export type StatusDelegation = (typeof StatusDelegation)[keyof typeof StatusDelegation] | (string & {});

export const statusDelegationSchema: EnumSchema<StatusDelegation> =
  s.enumOf<StatusDelegation>(StatusDelegation);
