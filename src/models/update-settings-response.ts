import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settingsSchema, type Settings } from "./settings.js";

export type UpdateSettingsResponse = {
  settings?: Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSettingsResponseSchema: Schema<UpdateSettingsResponse> = s.object<UpdateSettingsResponse>(
  {
    settings: s.optional(s.lazy(() => settingsSchema)),
  },
  { additionalProperties: s.json() },
);
