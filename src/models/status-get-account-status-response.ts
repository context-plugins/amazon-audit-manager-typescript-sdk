import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Amazon Web Services account. */
export const StatusGetAccountStatusResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusGetAccountStatusResponse =
  | (typeof StatusGetAccountStatusResponse)[keyof typeof StatusGetAccountStatusResponse]
  | (string & {});

export const statusGetAccountStatusResponseSchema: EnumSchema<StatusGetAccountStatusResponse> =
  s.enumOf<StatusGetAccountStatusResponse>(StatusGetAccountStatusResponse);
