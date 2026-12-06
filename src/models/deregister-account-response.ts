import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type DeregisterAccountResponse = {
  /** The registration status of the account. */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterAccountResponseSchema: Schema<DeregisterAccountResponse> =
  s.object<DeregisterAccountResponse>(
    {
      status: s.optional(s.lazy(() => statusSchema)),
    },
    { additionalProperties: s.json() },
  );
