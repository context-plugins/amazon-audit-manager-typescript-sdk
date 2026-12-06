import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";

export type AssessmentReportsDestination = {
  /** The destination type, such as Amazon S3. */
  destinationType?: DestinationType;
  /** The destination bucket where Audit Manager stores assessment reports. */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentReportsDestinationSchema: Schema<AssessmentReportsDestination> =
  s.object<AssessmentReportsDestination>(
    {
      destinationType: s.optional(s.lazy(() => destinationTypeSchema)),
      destination: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
