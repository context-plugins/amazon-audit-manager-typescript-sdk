import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountDeregisterOrganizationAdminAccountRequest = {
  /** The identifier for the administrator account. */
  adminAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountDeregisterOrganizationAdminAccountRequestSchema: Schema<AccountDeregisterOrganizationAdminAccountRequest> =
  s.object<AccountDeregisterOrganizationAdminAccountRequest>(
    {
      adminAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
