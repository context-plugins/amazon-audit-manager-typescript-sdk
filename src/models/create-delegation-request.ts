import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleTypeSchema, type RoleType } from "./role-type.js";

export type CreateDelegationRequest = {
  /** A comment that's related to the delegation request. */
  comment?: string;
  /** The unique identifier for the control set. */
  controlSetId?: string;
  /** The Amazon Resource Name (ARN) of the IAM role. */
  roleArn?: string;
  /**
   * The type of customer persona. In CreateAssessment, roleType can only be PROCESS_OWNER. In
   * UpdateSettings, roleType can only be PROCESS_OWNER. In BatchCreateDelegationByAssessment,
   * roleType can only be RESOURCE_OWNER.
   */
  roleType?: RoleType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDelegationRequestSchema: Schema<CreateDelegationRequest> =
  s.object<CreateDelegationRequest>(
    {
      comment: s.optional(s.string()),
      controlSetId: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      roleType: s.optional(s.lazy(() => roleTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
