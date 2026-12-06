import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the account registration request. */
export const StatusRegisterAccountResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusRegisterAccountResponse =
  | (typeof StatusRegisterAccountResponse)[keyof typeof StatusRegisterAccountResponse]
  | (string & {});

export const statusRegisterAccountResponseSchema: EnumSchema<StatusRegisterAccountResponse> =
  s.enumOf<StatusRegisterAccountResponse>(StatusRegisterAccountResponse);
