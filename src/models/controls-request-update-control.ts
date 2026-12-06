import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlMappingSourceSchema, type ControlMappingSource } from "./control-mapping-source.js";

export type ControlsRequestUpdateControl = {
  /** The name of the updated control. */
  name: string;
  /** The optional description of the control. */
  description?: string;
  /** The steps that you should follow to determine if the control is met. */
  testingInformation?: string;
  /** The title of the action plan for remediating the control. */
  actionPlanTitle?: string;
  /** The recommended actions to carry out if the control isn't fulfilled. */
  actionPlanInstructions?: string;
  /** The data mapping sources for the control. */
  controlMappingSources: ControlMappingSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlsRequestUpdateControlSchema: Schema<ControlsRequestUpdateControl> =
  s.object<ControlsRequestUpdateControl>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      testingInformation: s.optional(s.string()),
      actionPlanTitle: s.optional(s.string()),
      actionPlanInstructions: s.optional(s.string()),
      controlMappingSources: s.array(s.lazy(() => controlMappingSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
