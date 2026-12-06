import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeLogSchema, type ChangeLog } from "./change-log.js";

export type GetChangeLogsResponse = {
  /** The list of user activity for the control. */
  changeLogs?: ChangeLog[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getChangeLogsResponseSchema: Schema<GetChangeLogsResponse> = s.object<GetChangeLogsResponse>(
  {
    changeLogs: s.optional(s.array(s.lazy(() => changeLogSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
