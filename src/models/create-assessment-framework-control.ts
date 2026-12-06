import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAssessmentFrameworkControl = {
  /** The unique identifier of the control. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentFrameworkControlSchema: Schema<CreateAssessmentFrameworkControl> =
  s.object<CreateAssessmentFrameworkControl>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
