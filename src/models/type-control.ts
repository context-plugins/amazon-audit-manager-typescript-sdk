import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the control is a standard control or a custom control. */
export const TypeControl = {
  Standard: "Standard",
  Custom: "Custom",
  Core: "Core",
} as const;
export type TypeControl = (typeof TypeControl)[keyof typeof TypeControl] | (string & {});

export const typeControlSchema: EnumSchema<TypeControl> = s.enumOf<TypeControl>(TypeControl);
