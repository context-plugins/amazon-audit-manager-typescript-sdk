import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how often evidence is collected from the control mapping source. */
export const SourceFrequency = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Monthly: "MONTHLY",
} as const;
export type SourceFrequency = (typeof SourceFrequency)[keyof typeof SourceFrequency] | (string & {});

export const sourceFrequencySchema: EnumSchema<SourceFrequency> = s.enumOf<SourceFrequency>(SourceFrequency);
