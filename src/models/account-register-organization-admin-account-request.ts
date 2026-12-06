import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountRegisterOrganizationAdminAccountRequest = {
  /** The identifier for the delegated administrator account. */
  adminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountRegisterOrganizationAdminAccountRequestSchema: Schema<AccountRegisterOrganizationAdminAccountRequest> =
  s.object<AccountRegisterOrganizationAdminAccountRequest>(
    {
      adminAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
