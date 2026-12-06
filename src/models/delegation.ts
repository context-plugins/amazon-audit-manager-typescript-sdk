import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleTypeSchema, type RoleType } from "./role-type.js";
import { statusDelegationSchema, type StatusDelegation } from "./status-delegation.js";

export type Delegation = {
  /** The unique identifier for the delegation. */
  id?: string;
  /** The name of the assessment that's associated with the delegation. */
  assessmentName?: string;
  /** The identifier for the assessment that's associated with the delegation. */
  assessmentId?: string;
  /** The status of the delegation. */
  status?: StatusDelegation;
  /** The Amazon Resource Name (ARN) of the IAM role. */
  roleArn?: string;
  /**
   * The type of customer persona. In CreateAssessment, roleType can only be PROCESS_OWNER. In
   * UpdateSettings, roleType can only be PROCESS_OWNER. In BatchCreateDelegationByAssessment,
   * roleType can only be RESOURCE_OWNER.
   */
  roleType?: RoleType;
  /** Specifies when the delegation was created. */
  creationTime?: Date;
  /** Specifies when the delegation was last updated. */
  lastUpdated?: Date;
  /** The identifier for the control set that's associated with the delegation. */
  controlSetId?: string;
  /** The comment that's related to the delegation. */
  comment?: string;
  /** The user or role that created the delegation. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegationSchema: Schema<Delegation> = s.object<Delegation>(
  {
    id: s.optional(s.string()),
    assessmentName: s.optional(s.string()),
    assessmentId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDelegationSchema)),
    roleArn: s.optional(s.string()),
    roleType: s.optional(s.lazy(() => roleTypeSchema)),
    creationTime: s.optional(s.dateTime()),
    lastUpdated: s.optional(s.dateTime()),
    controlSetId: s.optional(s.string()),
    comment: s.optional(s.string()),
    createdBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
