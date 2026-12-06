import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlMappingSourceSchema, type ControlMappingSource } from "./control-mapping-source.js";
import { stateSchema, type State } from "./state.js";
import { typeControlSchema, type TypeControl } from "./type-control.js";

export type ControlAwsAuditManagerFrameworksApi = {
  /** The Amazon Resource Name (ARN) of the control. */
  arn?: string;
  /** The unique identifier for the control. */
  id?: string;
  /** Specifies whether the control is a standard control or a custom control. */
  type?: TypeControl;
  /** The name of the control. */
  name?: string;
  /** The description of the control. */
  description?: string;
  /** The steps that you should follow to determine if the control has been satisfied. */
  testingInformation?: string;
  /** The title of the action plan for remediating the control. */
  actionPlanTitle?: string;
  /** The recommended actions to carry out if the control isn't fulfilled. */
  actionPlanInstructions?: string;
  /**
   * The data source types that determine where Audit Manager collects evidence from for the
   * control.
   */
  controlSources?: string;
  /** The data mapping sources for the control. */
  controlMappingSources?: ControlMappingSource[];
  /** The time when the control was created. */
  createdAt?: Date;
  /** The time when the control was most recently updated. */
  lastUpdatedAt?: Date;
  /** The user or role that created the control. */
  createdBy?: string;
  /** The user or role that most recently updated the control. */
  lastUpdatedBy?: string;
  /** The tags associated with the control. */
  tags?: Record<string, string>;
  /**
   * The state of the control. The END_OF_SUPPORT state is applicable to standard controls only.
   * This state indicates that the standard control can still be used to collect evidence, but Audit
   * Manager is no longer updating or maintaining that control.
   */
  state?: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlAwsAuditManagerFrameworksApiSchema: Schema<ControlAwsAuditManagerFrameworksApi> =
  s.object<ControlAwsAuditManagerFrameworksApi>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeControlSchema)),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      testingInformation: s.optional(s.string()),
      actionPlanTitle: s.optional(s.string()),
      actionPlanInstructions: s.optional(s.string()),
      controlSources: s.optional(s.string()),
      controlMappingSources: s.optional(s.array(s.lazy(() => controlMappingSourceSchema))),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      lastUpdatedBy: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      state: s.optional(s.lazy(() => stateSchema)),
    },
    { additionalProperties: s.json() },
  );
