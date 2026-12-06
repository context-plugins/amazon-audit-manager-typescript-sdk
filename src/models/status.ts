import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The registration status of the account. */
export const Status = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
