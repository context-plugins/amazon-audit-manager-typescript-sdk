import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListAssessments = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusListAssessments =
  | (typeof StatusListAssessments)[keyof typeof StatusListAssessments]
  | (string & {});

export const statusListAssessmentsSchema: EnumSchema<StatusListAssessments> =
  s.enumOf<StatusListAssessments>(StatusListAssessments);
