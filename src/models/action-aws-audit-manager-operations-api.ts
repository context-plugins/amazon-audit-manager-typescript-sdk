import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that was performed. */
export const ActionAwsAuditManagerOperationsApi = {
  Create: "CREATE",
  UpdateMetadata: "UPDATE_METADATA",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Delete: "DELETE",
  UnderReview: "UNDER_REVIEW",
  Reviewed: "REVIEWED",
  ImportEvidence: "IMPORT_EVIDENCE",
} as const;
export type ActionAwsAuditManagerOperationsApi =
  | (typeof ActionAwsAuditManagerOperationsApi)[keyof typeof ActionAwsAuditManagerOperationsApi]
  | (string & {});

export const actionAwsAuditManagerOperationsApiSchema: EnumSchema<ActionAwsAuditManagerOperationsApi> =
  s.enumOf<ActionAwsAuditManagerOperationsApi>(ActionAwsAuditManagerOperationsApi);
