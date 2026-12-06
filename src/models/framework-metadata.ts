import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FrameworkMetadata = {
  /** The name of the framework. */
  name?: string;
  /** The description of the framework. */
  description?: string;
  /** The logo that's associated with the framework. */
  logo?: string;
  /**
   * The compliance standard that's associated with the framework. For example, this could be PCI
   * DSS or HIPAA.
   */
  complianceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameworkMetadataSchema: Schema<FrameworkMetadata> = s.object<FrameworkMetadata>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    logo: s.optional(s.string()),
    complianceType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
