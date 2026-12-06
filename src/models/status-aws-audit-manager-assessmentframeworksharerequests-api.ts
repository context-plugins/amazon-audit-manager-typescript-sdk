import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the share request. */
export const StatusAwsAuditManagerAssessmentframeworksharerequestsApi = {
  Active: "ACTIVE",
  Replicating: "REPLICATING",
  Shared: "SHARED",
  Expiring: "EXPIRING",
  Failed: "FAILED",
  Expired: "EXPIRED",
  Declined: "DECLINED",
  Revoked: "REVOKED",
} as const;
export type StatusAwsAuditManagerAssessmentframeworksharerequestsApi =
  | (typeof StatusAwsAuditManagerAssessmentframeworksharerequestsApi)[keyof typeof StatusAwsAuditManagerAssessmentframeworksharerequestsApi]
  | (string & {});

export const statusAwsAuditManagerAssessmentframeworksharerequestsApiSchema: EnumSchema<StatusAwsAuditManagerAssessmentframeworksharerequestsApi> =
  s.enumOf<StatusAwsAuditManagerAssessmentframeworksharerequestsApi>(
    StatusAwsAuditManagerAssessmentframeworksharerequestsApi,
  );
