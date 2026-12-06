import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsService = {
  /** The name of the Amazon Web Services service. */
  serviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsServiceSchema: Schema<AwsService> = s.object<AwsService>(
  {
    serviceName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
