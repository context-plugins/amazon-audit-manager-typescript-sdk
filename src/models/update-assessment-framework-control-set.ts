import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createAssessmentFrameworkControlSchema,
  type CreateAssessmentFrameworkControl,
} from "./create-assessment-framework-control.js";

export type UpdateAssessmentFrameworkControlSet = {
  /** The unique identifier for the control set. */
  id?: string;
  /** The name of the control set. */
  name: string;
  /** The list of controls that are contained within the control set. */
  controls: CreateAssessmentFrameworkControl[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssessmentFrameworkControlSetSchema: Schema<UpdateAssessmentFrameworkControlSet> =
  s.object<UpdateAssessmentFrameworkControlSet>(
    {
      id: s.optional(s.string()),
      name: s.string(),
      controls: s.array(s.lazy(() => createAssessmentFrameworkControlSchema)),
    },
    { additionalProperties: s.json() },
  );
