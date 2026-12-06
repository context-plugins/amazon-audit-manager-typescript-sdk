import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FrameworkType = {
  Standard: "Standard",
  Custom: "Custom",
} as const;
export type FrameworkType = (typeof FrameworkType)[keyof typeof FrameworkType] | (string & {});

export const frameworkTypeSchema: EnumSchema<FrameworkType> = s.enumOf<FrameworkType>(FrameworkType);
