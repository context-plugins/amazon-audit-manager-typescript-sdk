import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameworkSchema, type Framework } from "./framework.js";

export type GetAssessmentFrameworkResponse = {
  framework?: Framework;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssessmentFrameworkResponseSchema: Schema<GetAssessmentFrameworkResponse> =
  s.object<GetAssessmentFrameworkResponse>(
    {
      framework: s.optional(s.lazy(() => frameworkSchema)),
    },
    { additionalProperties: s.json() },
  );
