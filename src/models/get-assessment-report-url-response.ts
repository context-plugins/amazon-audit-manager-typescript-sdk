import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { urlSchema, type Url } from "./url.js";

export type GetAssessmentReportUrlResponse = {
  preSignedUrl?: Url;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssessmentReportUrlResponseSchema: Schema<GetAssessmentReportUrlResponse> =
  s.object<GetAssessmentReportUrlResponse>(
    {
      preSignedUrl: s.optional(s.lazy(() => urlSchema)),
    },
    { additionalProperties: s.json() },
  );
