import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOrganizationAdminAccountResponse = {
  /** The identifier for the administrator account. */
  adminAccountId?: string;
  /** The identifier for the organization. */
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationAdminAccountResponseSchema: Schema<GetOrganizationAdminAccountResponse> =
  s.object<GetOrganizationAdminAccountResponse>(
    {
      adminAccountId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
