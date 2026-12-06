import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the assessment. */
export const StatusAwsAuditManagerAssessmentsApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAwsAuditManagerAssessmentsApi =
  | (typeof StatusAwsAuditManagerAssessmentsApi)[keyof typeof StatusAwsAuditManagerAssessmentsApi]
  | (string & {});

export const statusAwsAuditManagerAssessmentsApiSchema: EnumSchema<StatusAwsAuditManagerAssessmentsApi> =
  s.enumOf<StatusAwsAuditManagerAssessmentsApi>(StatusAwsAuditManagerAssessmentsApi);
