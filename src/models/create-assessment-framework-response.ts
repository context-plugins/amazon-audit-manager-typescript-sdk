import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameworkSchema, type Framework } from "./framework.js";

export type CreateAssessmentFrameworkResponse = {
  framework?: Framework;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentFrameworkResponseSchema: Schema<CreateAssessmentFrameworkResponse> =
  s.object<CreateAssessmentFrameworkResponse>(
    {
      framework: s.optional(s.lazy(() => frameworkSchema)),
    },
    { additionalProperties: s.json() },
  );
