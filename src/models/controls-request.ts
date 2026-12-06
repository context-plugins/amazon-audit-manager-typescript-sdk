import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createControlMappingSourceSchema,
  type CreateControlMappingSource,
} from "./create-control-mapping-source.js";

export type ControlsRequest = {
  /** The name of the control. */
  name: string;
  /** The description of the control. */
  description?: string;
  /** The steps to follow to determine if the control is satisfied. */
  testingInformation?: string;
  /** The title of the action plan for remediating the control. */
  actionPlanTitle?: string;
  /** The recommended actions to carry out if the control isn't fulfilled. */
  actionPlanInstructions?: string;
  /** The data mapping sources for the control. */
  controlMappingSources: CreateControlMappingSource[];
  /** The tags that are associated with the control. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlsRequestSchema: Schema<ControlsRequest> = s.object<ControlsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    testingInformation: s.optional(s.string()),
    actionPlanTitle: s.optional(s.string()),
    actionPlanInstructions: s.optional(s.string()),
    controlMappingSources: s.array(s.lazy(() => createControlMappingSourceSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
