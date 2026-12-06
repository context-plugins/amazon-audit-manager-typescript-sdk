import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentControlSchema, type AssessmentControl } from "./assessment-control.js";
import { delegationSchema, type Delegation } from "./delegation.js";
import { roleSchema, type Role } from "./role.js";
import {
  statusAssessmentControlSetSchema,
  type StatusAssessmentControlSet,
} from "./status-assessment-control-set.js";

export type AssessmentControlSet = {
  /**
   * The identifier of the control set in the assessment. This is the control set name in a plain
   * string format.
   */
  id?: string;
  /** The description for the control set. */
  description?: string;
  /** The current status of the control set. */
  status?: StatusAssessmentControlSet;
  /** The roles that are associated with the control set. */
  roles?: Role[];
  /** The list of controls that's contained with the control set. */
  controls?: AssessmentControl[];
  /** The delegations that are associated with the control set. */
  delegations?: Delegation[];
  /** The total number of evidence objects that are retrieved automatically for the control set. */
  systemEvidenceCount?: number;
  /** The total number of evidence objects that are uploaded manually to the control set. */
  manualEvidenceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentControlSetSchema: Schema<AssessmentControlSet> = s.object<AssessmentControlSet>(
  {
    id: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAssessmentControlSetSchema)),
    roles: s.optional(s.array(s.lazy(() => roleSchema))),
    controls: s.optional(s.array(s.lazy(() => assessmentControlSchema))),
    delegations: s.optional(s.array(s.lazy(() => delegationSchema))),
    systemEvidenceCount: s.optional(s.int()),
    manualEvidenceCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
