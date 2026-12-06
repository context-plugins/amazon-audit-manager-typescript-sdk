import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the control. The END_OF_SUPPORT state is applicable to standard controls only. This
 * state indicates that the standard control can still be used to collect evidence, but Audit
 * Manager is no longer updating or maintaining that control.
 */
export const State = {
  Active: "ACTIVE",
  EndOfSupport: "END_OF_SUPPORT",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
