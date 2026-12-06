import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ControlComment = {
  /** The name of the user who authored the comment. */
  authorName?: string;
  /** The body text of a control comment. */
  commentBody?: string;
  /** The time when the comment was posted. */
  postedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlCommentSchema: Schema<ControlComment> = s.object<ControlComment>(
  {
    authorName: s.optional(s.string()),
    commentBody: s.optional(s.string()),
    postedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
