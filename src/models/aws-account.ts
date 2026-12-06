import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsAccount = {
  /** The identifier for the Amazon Web Services account. */
  id?: string;
  /** The email address that's associated with the Amazon Web Services account. */
  emailAddress?: string;
  /** The name of the Amazon Web Services account. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsAccountSchema: Schema<AwsAccount> = s.object<AwsAccount>(
  {
    id: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
