import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentReportsDestinationSchema,
  type AssessmentReportsDestination,
} from "./assessment-reports-destination.js";
import {
  defaultExportDestinationSchema,
  type DefaultExportDestination,
} from "./default-export-destination.js";
import { deregistrationPolicySchema, type DeregistrationPolicy } from "./deregistration-policy.js";
import { roleSchema, type Role } from "./role.js";

export type SettingsRequest = {
  /**
   * The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends
   * notifications to.
   */
  snsTopic?: string;
  defaultAssessmentReportsDestination?: AssessmentReportsDestination;
  /** A list of the default audit owners. */
  defaultProcessOwners?: Role[];
  /** The KMS key details. */
  kmsKey?: string;
  /**
   * Specifies whether the evidence finder feature is enabled. Change this attribute to enable or
   * disable evidence finder. When you use this attribute to disable evidence finder, Audit Manager
   * deletes the event data store that’s used to query your evidence data. As a result, you can’t
   * re-enable evidence finder and use the feature again. Your only alternative is to deregister and
   * then re-register Audit Manager.
   */
  evidenceFinderEnabled?: boolean;
  deregistrationPolicy?: DeregistrationPolicy;
  defaultExportDestination?: DefaultExportDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settingsRequestSchema: Schema<SettingsRequest> = s.object<SettingsRequest>(
  {
    snsTopic: s.optional(s.string()),
    defaultAssessmentReportsDestination: s.optional(s.lazy(() => assessmentReportsDestinationSchema)),
    defaultProcessOwners: s.optional(s.array(s.lazy(() => roleSchema))),
    kmsKey: s.optional(s.string()),
    evidenceFinderEnabled: s.optional(s.boolean()),
    deregistrationPolicy: s.optional(s.lazy(() => deregistrationPolicySchema)),
    defaultExportDestination: s.optional(s.lazy(() => defaultExportDestinationSchema)),
  },
  { additionalProperties: s.json() },
);
