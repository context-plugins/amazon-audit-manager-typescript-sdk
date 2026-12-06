import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlSetSchema, type ControlSet } from "./control-set.js";
import { typeFrameworkSchema, type TypeFramework } from "./type-framework.js";

export type Framework = {
  /** The Amazon Resource Name (ARN) of the framework. */
  arn?: string;
  /** The unique identifier for the framework. */
  id?: string;
  /** The name of the framework. */
  name?: string;
  /** Specifies whether the framework is a standard framework or a custom framework. */
  type?: TypeFramework;
  /** The compliance type that the framework supports, such as CIS or HIPAA. */
  complianceType?: string;
  /** The description of the framework. */
  description?: string;
  /** The logo that's associated with the framework. */
  logo?: string;
  /**
   * The control data sources where Audit Manager collects evidence from. This API parameter is no
   * longer supported.
   */
  controlSources?: string;
  /**
   * The control sets that are associated with the framework. The Controls object returns a partial
   * response when called through Framework APIs. For a complete Controls object, use GetControl.
   */
  controlSets?: ControlSet[];
  /** The time when the framework was created. */
  createdAt?: Date;
  /** The time when the framework was most recently updated. */
  lastUpdatedAt?: Date;
  /** The user or role that created the framework. */
  createdBy?: string;
  /** The user or role that most recently updated the framework. */
  lastUpdatedBy?: string;
  /** The tags that are associated with the framework. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameworkSchema: Schema<Framework> = s.object<Framework>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeFrameworkSchema)),
    complianceType: s.optional(s.string()),
    description: s.optional(s.string()),
    logo: s.optional(s.string()),
    controlSources: s.optional(s.string()),
    controlSets: s.optional(s.array(s.lazy(() => controlSetSchema))),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
