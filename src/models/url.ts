import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Url = {
  /** The name or word that's used as a hyperlink to the URL. */
  hyperlinkName?: string;
  /** The unique identifier for the internet resource. */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const urlSchema: Schema<Url> = s.object<Url>(
  {
    hyperlinkName: s.optional(s.string()),
    link: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
