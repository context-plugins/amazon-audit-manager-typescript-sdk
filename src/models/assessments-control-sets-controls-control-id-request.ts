import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlStatusSchema, type ControlStatus } from "./control-status.js";

export type AssessmentsControlSetsControlsControlIdRequest = {
  /** The status of the control. */
  controlStatus?: ControlStatus;
  /** The comment body text for the control. */
  commentBody?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsControlSetsControlsControlIdRequestSchema: Schema<AssessmentsControlSetsControlsControlIdRequest> =
  s.object<AssessmentsControlSetsControlsControlIdRequest>(
    {
      controlStatus: s.optional(s.lazy(() => controlStatusSchema)),
      commentBody: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
