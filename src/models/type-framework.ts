import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the framework is a standard framework or a custom framework. */
export const TypeFramework = {
  Standard: "Standard",
  Custom: "Custom",
} as const;
export type TypeFramework = (typeof TypeFramework)[keyof typeof TypeFramework] | (string & {});

export const typeFrameworkSchema: EnumSchema<TypeFramework> = s.enumOf<TypeFramework>(TypeFramework);
