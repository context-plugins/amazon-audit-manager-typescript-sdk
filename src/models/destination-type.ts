import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The destination type, such as Amazon S3. */
export const DestinationType = {
  S3: "S3",
} as const;
export type DestinationType = (typeof DestinationType)[keyof typeof DestinationType] | (string & {});

export const destinationTypeSchema: EnumSchema<DestinationType> = s.enumOf<DestinationType>(DestinationType);
