import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resource = {
  /** The Amazon Resource Name (ARN) for the resource. */
  arn?: string;
  /** The value of the resource. */
  value?: string;
  /**
   * The evaluation status for a resource that was assessed when collecting compliance check
   * evidence. Audit Manager classes the resource as non-compliant if Security Hub CSPM reports a
   * Fail result, or if Config reports a Non-compliant result. Audit Manager classes the resource as
   * compliant if Security Hub CSPM reports a Pass result, or if Config reports a Compliant result.
   * If a compliance check isn't available or applicable, then no compliance evaluation can be made
   * for that resource. This is the case if a resource assessment uses Config or Security Hub CSPM
   * as the underlying data source type, but
   */
  complianceCheck?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    arn: s.optional(s.string()),
    value: s.optional(s.string()),
    complianceCheck: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
