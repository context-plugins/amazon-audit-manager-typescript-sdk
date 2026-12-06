import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListKeywordsForDataSourceResponse = {
  /** The list of keywords for the control mapping source. */
  keywords?: string[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKeywordsForDataSourceResponseSchema: Schema<ListKeywordsForDataSourceResponse> =
  s.object<ListKeywordsForDataSourceResponse>(
    {
      keywords: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
