import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDelegationMetadataSchema,
  type StatusDelegationMetadata,
} from "./status-delegation-metadata.js";

export type DelegationMetadata = {
  /** The unique identifier for the delegation. */
  id?: string;
  /** The name of the associated assessment. */
  assessmentName?: string;
  /** The unique identifier for the assessment. */
  assessmentId?: string;
  /** The current status of the delegation. */
  status?: StatusDelegationMetadata;
  /** The Amazon Resource Name (ARN) of the IAM role. */
  roleArn?: string;
  /** Specifies when the delegation was created. */
  creationTime?: Date;
  /** Specifies the name of the control set that was delegated for review. */
  controlSetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegationMetadataSchema: Schema<DelegationMetadata> = s.object<DelegationMetadata>(
  {
    id: s.optional(s.string()),
    assessmentName: s.optional(s.string()),
    assessmentId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDelegationMetadataSchema)),
    roleArn: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    controlSetName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
