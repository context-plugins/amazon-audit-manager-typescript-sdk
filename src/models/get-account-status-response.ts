import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetAccountStatusResponseSchema,
  type StatusGetAccountStatusResponse,
} from "./status-get-account-status-response.js";

export type GetAccountStatusResponse = {
  /** The status of the Amazon Web Services account. */
  status?: StatusGetAccountStatusResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountStatusResponseSchema: Schema<GetAccountStatusResponse> =
  s.object<GetAccountStatusResponse>(
    {
      status: s.optional(s.lazy(() => statusGetAccountStatusResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
