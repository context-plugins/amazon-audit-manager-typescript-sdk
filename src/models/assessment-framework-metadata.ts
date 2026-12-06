import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsAuditManagerFrameworksApiSchema,
  type TypeAwsAuditManagerFrameworksApi,
} from "./type-aws-audit-manager-frameworks-api.js";

export type AssessmentFrameworkMetadata = {
  /** The Amazon Resource Name (ARN) of the framework. */
  arn?: string;
  /** The unique identifier for the framework. */
  id?: string;
  /** The framework type, such as a standard framework or a custom framework. */
  type?: TypeAwsAuditManagerFrameworksApi;
  /** The name of the framework. */
  name?: string;
  /** The description of the framework. */
  description?: string;
  /** The logo that's associated with the framework. */
  logo?: string;
  /** The compliance type that the new custom framework supports, such as CIS or HIPAA. */
  complianceType?: string;
  /** The number of controls that are associated with the framework. */
  controlsCount?: number;
  /** The number of control sets that are associated with the framework. */
  controlSetsCount?: number;
  /** The time when the framework was created. */
  createdAt?: Date;
  /** The time when the framework was most recently updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworkMetadataSchema: Schema<AssessmentFrameworkMetadata> =
  s.object<AssessmentFrameworkMetadata>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAwsAuditManagerFrameworksApiSchema)),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      logo: s.optional(s.string()),
      complianceType: s.optional(s.string()),
      controlsCount: s.optional(s.int()),
      controlSetsCount: s.optional(s.int()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
