import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the delegation. */
export const StatusDelegationMetadata = {
  InProgress: "IN_PROGRESS",
  UnderReview: "UNDER_REVIEW",
  Complete: "COMPLETE",
} as const;
export type StatusDelegationMetadata =
  | (typeof StatusDelegationMetadata)[keyof typeof StatusDelegationMetadata]
  | (string & {});

export const statusDelegationMetadataSchema: EnumSchema<StatusDelegationMetadata> =
  s.enumOf<StatusDelegationMetadata>(StatusDelegationMetadata);
