import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the specified assessment report. */
export const StatusAwsAuditManagerReportsApi = {
  Complete: "COMPLETE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type StatusAwsAuditManagerReportsApi =
  | (typeof StatusAwsAuditManagerReportsApi)[keyof typeof StatusAwsAuditManagerReportsApi]
  | (string & {});

export const statusAwsAuditManagerReportsApiSchema: EnumSchema<StatusAwsAuditManagerReportsApi> =
  s.enumOf<StatusAwsAuditManagerReportsApi>(StatusAwsAuditManagerReportsApi);
