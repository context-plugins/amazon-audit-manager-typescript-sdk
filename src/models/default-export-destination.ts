import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";

export type DefaultExportDestination = {
  /** The destination type, such as Amazon S3. */
  destinationType?: DestinationType;
  /** The destination bucket where Audit Manager stores exported files. */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultExportDestinationSchema: Schema<DefaultExportDestination> =
  s.object<DefaultExportDestination>(
    {
      destinationType: s.optional(s.lazy(() => destinationTypeSchema)),
      destination: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
