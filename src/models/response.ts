import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The response of the control. */
export const Response = {
  Manual: "MANUAL",
  Automate: "AUTOMATE",
  Defer: "DEFER",
  Ignore: "IGNORE",
} as const;
export type Response = (typeof Response)[keyof typeof Response] | (string & {});

export const responseSchema: EnumSchema<Response> = s.enumOf<Response>(Response);
