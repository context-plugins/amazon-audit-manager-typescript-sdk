import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlSchema, type Control } from "./control.js";

export type GetControlResponse = {
  control?: Control;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getControlResponseSchema: Schema<GetControlResponse> = s.object<GetControlResponse>(
  {
    control: s.optional(s.lazy(() => controlSchema)),
  },
  { additionalProperties: s.json() },
);
