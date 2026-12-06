import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ControlMetadata = {
  /** The Amazon Resource Name (ARN) of the control. */
  arn?: string;
  /** The unique identifier for the control. */
  id?: string;
  /** The name of the control. */
  name?: string;
  /** The data source that determines where Audit Manager collects evidence from for the control. */
  controlSources?: string;
  /** The time when the control was created. */
  createdAt?: Date;
  /** The time when the control was most recently updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlMetadataSchema: Schema<ControlMetadata> = s.object<ControlMetadata>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    controlSources: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
