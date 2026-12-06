import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createAssessmentFrameworkControlSchema,
  type CreateAssessmentFrameworkControl,
} from "./create-assessment-framework-control.js";

export type CreateAssessmentFrameworkControlSet = {
  /** The name of the control set. */
  name: string;
  /** The list of controls within the control set. This doesn't contain the control set ID. */
  controls?: CreateAssessmentFrameworkControl[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentFrameworkControlSetSchema: Schema<CreateAssessmentFrameworkControlSet> =
  s.object<CreateAssessmentFrameworkControlSet>(
    {
      name: s.string(),
      controls: s.optional(s.array(s.lazy(() => createAssessmentFrameworkControlSchema))),
    },
    { additionalProperties: s.json() },
  );
