import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateAssessmentReportIntegrityResponse = {
  /** Specifies whether the signature key is valid. */
  signatureValid?: boolean;
  /** The signature algorithm that's used to code sign the assessment report file. */
  signatureAlgorithm?: string;
  /** The date and time signature that specifies when the assessment report was created. */
  signatureDateTime?: string;
  /** The unique identifier for the validation signature key. */
  signatureKeyId?: string;
  /** Represents any errors that occurred when validating the assessment report. */
  validationErrors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateAssessmentReportIntegrityResponseSchema: Schema<ValidateAssessmentReportIntegrityResponse> =
  s.object<ValidateAssessmentReportIntegrityResponse>(
    {
      signatureValid: s.optional(s.boolean()),
      signatureAlgorithm: s.optional(s.string()),
      signatureDateTime: s.optional(s.string()),
      signatureKeyId: s.optional(s.string()),
      validationErrors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
