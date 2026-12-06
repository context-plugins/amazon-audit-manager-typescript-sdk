import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The setup option for the data source. This option reflects if the evidence collection method is
 * automated or manual. If you don’t provide a value for sourceSetUpOption, Audit Manager
 * automatically infers and populates the correct value based on the sourceType that you specify.
 */
export const SourceSetUpOption = {
  SystemControlsMapping: "System_Controls_Mapping",
  ProceduralControlsMapping: "Procedural_Controls_Mapping",
} as const;
export type SourceSetUpOption = (typeof SourceSetUpOption)[keyof typeof SourceSetUpOption] | (string & {});

export const sourceSetUpOptionSchema: EnumSchema<SourceSetUpOption> =
  s.enumOf<SourceSetUpOption>(SourceSetUpOption);
