import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlSchema, type Control } from "./control.js";

export type CreateControlResponse = {
  control?: Control;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createControlResponseSchema: Schema<CreateControlResponse> = s.object<CreateControlResponse>(
  {
    control: s.optional(s.lazy(() => controlSchema)),
  },
  { additionalProperties: s.json() },
);
