import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantFmevrkSchema, type StatusVariantFmevrk } from "./status-variant-fmevrk.js";

export type AssessmentsStatusRequest = {
  /** The current status of the assessment. */
  status: StatusVariantFmevrk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsStatusRequestSchema: Schema<AssessmentsStatusRequest> =
  s.object<AssessmentsStatusRequest>(
    {
      status: statusVariantFmevrkSchema,
    },
    { additionalProperties: s.json() },
  );
