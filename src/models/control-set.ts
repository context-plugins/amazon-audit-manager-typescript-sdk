import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  controlAwsAuditManagerFrameworksApiSchema,
  type ControlAwsAuditManagerFrameworksApi,
} from "./control-aws-audit-manager-frameworks-api.js";

export type ControlSet = {
  /**
   * The identifier of the control set in the assessment. This is the control set name in a plain
   * string format.
   */
  id?: string;
  /** The name of the control set. */
  name?: string;
  /** The list of controls within the control set. */
  controls?: ControlAwsAuditManagerFrameworksApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlSetSchema: Schema<ControlSet> = s.object<ControlSet>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    controls: s.optional(s.array(s.lazy(() => controlAwsAuditManagerFrameworksApiSchema))),
  },
  { additionalProperties: s.json() },
);
