import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the assessment. */
export const StatusVariantFmevrk = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusVariantFmevrk =
  | (typeof StatusVariantFmevrk)[keyof typeof StatusVariantFmevrk]
  | (string & {});

export const statusVariantFmevrkSchema: EnumSchema<StatusVariantFmevrk> =
  s.enumOf<StatusVariantFmevrk>(StatusVariantFmevrk);
