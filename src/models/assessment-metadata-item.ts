import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegationSchema, type Delegation } from "./delegation.js";
import { roleSchema, type Role } from "./role.js";
import { statusVariantFmevrkSchema, type StatusVariantFmevrk } from "./status-variant-fmevrk.js";

export type AssessmentMetadataItem = {
  /** The name of the assessment. */
  name?: string;
  /** The unique identifier for the assessment. */
  id?: string;
  /** The name of the compliance standard that's related to the assessment, such as PCI-DSS. */
  complianceType?: string;
  /** The current status of the assessment. */
  status?: StatusVariantFmevrk;
  /** The roles that are associated with the assessment. */
  roles?: Role[];
  /** The delegations that are associated with the assessment. */
  delegations?: Delegation[];
  /** Specifies when the assessment was created. */
  creationTime?: Date;
  /** The time of the most recent update. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentMetadataItemSchema: Schema<AssessmentMetadataItem> = s.object<AssessmentMetadataItem>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    complianceType: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusVariantFmevrkSchema)),
    roles: s.optional(s.array(s.lazy(() => roleSchema))),
    delegations: s.optional(s.array(s.lazy(() => delegationSchema))),
    creationTime: s.optional(s.dateTime()),
    lastUpdated: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
