import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRegisterAccountResponseSchema,
  type StatusRegisterAccountResponse,
} from "./status-register-account-response.js";

export type RegisterAccountResponse = {
  /** The status of the account registration request. */
  status?: StatusRegisterAccountResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerAccountResponseSchema: Schema<RegisterAccountResponse> =
  s.object<RegisterAccountResponse>(
    {
      status: s.optional(s.lazy(() => statusRegisterAccountResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
