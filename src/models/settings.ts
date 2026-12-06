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
import {
  evidenceFinderEnablementSchema,
  type EvidenceFinderEnablement,
} from "./evidence-finder-enablement.js";
import { roleSchema, type Role } from "./role.js";

export type Settings = {
  /** Specifies whether Organizations is enabled. */
  isAwsOrgEnabled?: boolean;
  /** The designated Amazon Simple Notification Service (Amazon SNS) topic. */
  snsTopic?: string;
  defaultAssessmentReportsDestination?: AssessmentReportsDestination;
  /** The designated default audit owners. */
  defaultProcessOwners?: Role[];
  /** The KMS key details. */
  kmsKey?: string;
  evidenceFinderEnablement?: EvidenceFinderEnablement;
  deregistrationPolicy?: DeregistrationPolicy;
  defaultExportDestination?: DefaultExportDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settingsSchema: Schema<Settings> = s.object<Settings>(
  {
    isAwsOrgEnabled: s.optional(s.boolean()),
    snsTopic: s.optional(s.string()),
    defaultAssessmentReportsDestination: s.optional(s.lazy(() => assessmentReportsDestinationSchema)),
    defaultProcessOwners: s.optional(s.array(s.lazy(() => roleSchema))),
    kmsKey: s.optional(s.string()),
    evidenceFinderEnablement: s.optional(s.lazy(() => evidenceFinderEnablementSchema)),
    deregistrationPolicy: s.optional(s.lazy(() => deregistrationPolicySchema)),
    defaultExportDestination: s.optional(s.lazy(() => defaultExportDestinationSchema)),
  },
  { additionalProperties: s.json() },
);
