import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceMetadata = {
  /** The name of the Amazon Web Services service. */
  name?: string;
  /** The display name of the Amazon Web Services service. */
  displayName?: string;
  /** The description of the Amazon Web Services service. */
  description?: string;
  /**
   * The category that the Amazon Web Services service belongs to, such as compute, storage, or
   * database.
   */
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceMetadataSchema: Schema<ServiceMetadata> = s.object<ServiceMetadata>(
  {
    name: s.optional(s.string()),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    category: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
