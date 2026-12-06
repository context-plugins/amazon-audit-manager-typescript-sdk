import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAwsAuditManagerOperationsApiSchema,
  type ActionAwsAuditManagerOperationsApi,
} from "./action-aws-audit-manager-operations-api.js";
import { objectTypeSchema, type ObjectType } from "./object-type.js";

export type ChangeLog = {
  /** The object that was changed, such as an assessment, control, or control set. */
  objectType?: ObjectType;
  /**
   * The name of the object that changed. This could be the name of an assessment, control, or
   * control set.
   */
  objectName?: string;
  /** The action that was performed. */
  action?: ActionAwsAuditManagerOperationsApi;
  /** The time when the action was performed and the changelog record was created. */
  createdAt?: Date;
  /** The user or role that performed the action. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeLogSchema: Schema<ChangeLog> = s.object<ChangeLog>(
  {
    objectType: s.optional(s.lazy(() => objectTypeSchema)),
    objectName: s.optional(s.string()),
    action: s.optional(s.lazy(() => actionAwsAuditManagerOperationsApiSchema)),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
