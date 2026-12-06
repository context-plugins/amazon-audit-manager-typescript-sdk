import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlMetadataSchema, type ControlMetadata } from "./control-metadata.js";

export type ListControlsResponse = {
  /** A list of metadata that the ListControls API returns for each control. */
  controlMetadataList?: ControlMetadata[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listControlsResponseSchema: Schema<ListControlsResponse> = s.object<ListControlsResponse>(
  {
    controlMetadataList: s.optional(s.array(s.lazy(() => controlMetadataSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
