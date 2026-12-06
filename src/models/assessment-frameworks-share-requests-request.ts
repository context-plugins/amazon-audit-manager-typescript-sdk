import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentFrameworksShareRequestsRequest = {
  /** The Amazon Web Services account of the recipient. */
  destinationAccount: string;
  /** The Amazon Web Services Region of the recipient. */
  destinationRegion: string;
  /** An optional comment from the sender about the share request. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworksShareRequestsRequestSchema: Schema<AssessmentFrameworksShareRequestsRequest> =
  s.object<AssessmentFrameworksShareRequestsRequest>(
    {
      destinationAccount: s.string(),
      destinationRegion: s.string(),
      comment: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
