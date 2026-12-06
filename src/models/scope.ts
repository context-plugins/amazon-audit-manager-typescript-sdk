import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsAccountSchema, type AwsAccount } from "./aws-account.js";
import { awsServiceSchema, type AwsService } from "./aws-service.js";

export type Scope = {
  /** The Amazon Web Services accounts that are included in the scope of the assessment. */
  awsAccounts?: AwsAccount[];
  /**
   * The Amazon Web Services services that are included in the scope of the assessment. This API
   * parameter is no longer supported. If you use this parameter to specify one or more Amazon Web
   * Services services, Audit Manager ignores this input. Instead, the value for awsServices will
   * show as empty.
   */
  awsServices?: AwsService[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeSchema: Schema<Scope> = s.object<Scope>(
  {
    awsAccounts: s.optional(s.array(s.lazy(() => awsAccountSchema))),
    awsServices: s.optional(s.array(s.lazy(() => awsServiceSchema))),
  },
  { additionalProperties: s.json() },
);
