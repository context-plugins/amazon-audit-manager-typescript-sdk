import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of customer persona. In CreateAssessment, roleType can only be PROCESS_OWNER. In
 * UpdateSettings, roleType can only be PROCESS_OWNER. In BatchCreateDelegationByAssessment,
 * roleType can only be RESOURCE_OWNER.
 */
export const RoleType = {
  ProcessOwner: "PROCESS_OWNER",
  ResourceOwner: "RESOURCE_OWNER",
} as const;
export type RoleType = (typeof RoleType)[keyof typeof RoleType] | (string & {});

export const roleTypeSchema: EnumSchema<RoleType> = s.enumOf<RoleType>(RoleType);
