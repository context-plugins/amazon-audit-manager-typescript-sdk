import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlSchema, type Control } from "./control.js";

export type UpdateControlResponse = {
  control?: Control;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateControlResponseSchema: Schema<UpdateControlResponse> = s.object<UpdateControlResponse>(
  {
    control: s.optional(s.lazy(() => controlSchema)),
  },
  { additionalProperties: s.json() },
);
