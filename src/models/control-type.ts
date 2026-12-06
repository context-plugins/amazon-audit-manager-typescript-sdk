import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ControlType = {
  Standard: "Standard",
  Custom: "Custom",
  Core: "Core",
} as const;
export type ControlType = (typeof ControlType)[keyof typeof ControlType] | (string & {});

export const controlTypeSchema: EnumSchema<ControlType> = s.enumOf<ControlType>(ControlType);
