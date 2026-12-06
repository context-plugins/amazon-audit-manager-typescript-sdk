import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The framework type, such as a standard framework or a custom framework. */
export const TypeAwsAuditManagerFrameworksApi = {
  Standard: "Standard",
  Custom: "Custom",
} as const;
export type TypeAwsAuditManagerFrameworksApi =
  | (typeof TypeAwsAuditManagerFrameworksApi)[keyof typeof TypeAwsAuditManagerFrameworksApi]
  | (string & {});

export const typeAwsAuditManagerFrameworksApiSchema: EnumSchema<TypeAwsAuditManagerFrameworksApi> =
  s.enumOf<TypeAwsAuditManagerFrameworksApi>(TypeAwsAuditManagerFrameworksApi);
