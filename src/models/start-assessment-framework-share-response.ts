import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentFrameworkShareRequestAwsAuditManagerOperationsApiSchema,
  type AssessmentFrameworkShareRequestAwsAuditManagerOperationsApi,
} from "./assessment-framework-share-request-aws-audit-manager-operations-api.js";

export type StartAssessmentFrameworkShareResponse = {
  assessmentFrameworkShareRequest?: AssessmentFrameworkShareRequestAwsAuditManagerOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAssessmentFrameworkShareResponseSchema: Schema<StartAssessmentFrameworkShareResponse> =
  s.object<StartAssessmentFrameworkShareResponse>(
    {
      assessmentFrameworkShareRequest: s.optional(
        s.lazy(() => assessmentFrameworkShareRequestAwsAuditManagerOperationsApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
