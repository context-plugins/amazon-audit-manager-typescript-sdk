import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the update action for the share request. */
export const Action = {
  Accept: "ACCEPT",
  Decline: "DECLINE",
  Revoke: "REVOKE",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
