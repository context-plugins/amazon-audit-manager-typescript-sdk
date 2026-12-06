import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the share request. */
export const StatusAssessmentFrameworkShareRequest = {
  Active: "ACTIVE",
  Replicating: "REPLICATING",
  Shared: "SHARED",
  Expiring: "EXPIRING",
  Failed: "FAILED",
  Expired: "EXPIRED",
  Declined: "DECLINED",
  Revoked: "REVOKED",
} as const;
export type StatusAssessmentFrameworkShareRequest =
  | (typeof StatusAssessmentFrameworkShareRequest)[keyof typeof StatusAssessmentFrameworkShareRequest]
  | (string & {});

export const statusAssessmentFrameworkShareRequestSchema: EnumSchema<StatusAssessmentFrameworkShareRequest> =
  s.enumOf<StatusAssessmentFrameworkShareRequest>(StatusAssessmentFrameworkShareRequest);
