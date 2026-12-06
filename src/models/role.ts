import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleTypeSchema, type RoleType } from "./role-type.js";

export type Role = {
  /**
   * The type of customer persona. In CreateAssessment, roleType can only be PROCESS_OWNER. In
   * UpdateSettings, roleType can only be PROCESS_OWNER. In BatchCreateDelegationByAssessment,
   * roleType can only be RESOURCE_OWNER.
   */
  roleType: RoleType;
  /** The Amazon Resource Name (ARN) of the IAM role. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleSchema: Schema<Role> = s.object<Role>(
  {
    roleType: roleTypeSchema,
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
