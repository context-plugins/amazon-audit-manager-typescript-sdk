import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settingsSchema, type Settings } from "./settings.js";

export type GetSettingsResponse = {
  settings?: Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSettingsResponseSchema: Schema<GetSettingsResponse> = s.object<GetSettingsResponse>(
  {
    settings: s.optional(s.lazy(() => settingsSchema)),
  },
  { additionalProperties: s.json() },
);
