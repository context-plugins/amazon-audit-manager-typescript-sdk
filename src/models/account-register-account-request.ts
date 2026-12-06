import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountRegisterAccountRequest = {
  /** The KMS key details. */
  kmsKey?: string;
  /** The delegated administrator account for Audit Manager. */
  delegatedAdminAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountRegisterAccountRequestSchema: Schema<AccountRegisterAccountRequest> =
  s.object<AccountRegisterAccountRequest>(
    {
      kmsKey: s.optional(s.string()),
      delegatedAdminAccount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
