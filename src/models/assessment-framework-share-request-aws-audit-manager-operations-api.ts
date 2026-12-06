import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAssessmentFrameworkShareRequestSchema,
  type StatusAssessmentFrameworkShareRequest,
} from "./status-assessment-framework-share-request.js";

export type AssessmentFrameworkShareRequestAwsAuditManagerOperationsApi = {
  /** The unique identifier for the share request. */
  id?: string;
  /** The unique identifier for the shared custom framework. */
  frameworkId?: string;
  /** The name of the custom framework that the share request is for. */
  frameworkName?: string;
  /** The description of the shared custom framework. */
  frameworkDescription?: string;
  /** The status of the share request. */
  status?: StatusAssessmentFrameworkShareRequest;
  /** The Amazon Web Services account of the sender. */
  sourceAccount?: string;
  /** The Amazon Web Services account of the recipient. */
  destinationAccount?: string;
  /** The Amazon Web Services Region of the recipient. */
  destinationRegion?: string;
  /** The time when the share request expires. */
  expirationTime?: Date;
  /** The time when the share request was created. */
  creationTime?: Date;
  /** Specifies when the share request was last updated. */
  lastUpdated?: Date;
  /** An optional comment from the sender about the share request. */
  comment?: string;
  /** The number of standard controls that are part of the shared custom framework. */
  standardControlsCount?: number;
  /** The number of custom controls that are part of the shared custom framework. */
  customControlsCount?: number;
  /** The compliance type that the shared custom framework supports, such as CIS or HIPAA. */
  complianceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworkShareRequestAwsAuditManagerOperationsApiSchema: Schema<AssessmentFrameworkShareRequestAwsAuditManagerOperationsApi> =
  s.object<AssessmentFrameworkShareRequestAwsAuditManagerOperationsApi>(
    {
      id: s.optional(s.string()),
      frameworkId: s.optional(s.string()),
      frameworkName: s.optional(s.string()),
      frameworkDescription: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAssessmentFrameworkShareRequestSchema)),
      sourceAccount: s.optional(s.string()),
      destinationAccount: s.optional(s.string()),
      destinationRegion: s.optional(s.string()),
      expirationTime: s.optional(s.dateTime()),
      creationTime: s.optional(s.dateTime()),
      lastUpdated: s.optional(s.dateTime()),
      comment: s.optional(s.string()),
      standardControlsCount: s.optional(s.int()),
      customControlsCount: s.optional(s.int()),
      complianceType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
