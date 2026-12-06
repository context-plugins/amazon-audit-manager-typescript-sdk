import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentControlSetSchema, type AssessmentControlSet } from "./assessment-control-set.js";
import { frameworkMetadataSchema, type FrameworkMetadata } from "./framework-metadata.js";

export type AssessmentFramework = {
  /** The unique identifier for the framework. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the framework. */
  arn?: string;
  metadata?: FrameworkMetadata;
  /** The control sets that are associated with the framework. */
  controlSets?: AssessmentControlSet[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentFrameworkSchema: Schema<AssessmentFramework> = s.object<AssessmentFramework>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    metadata: s.optional(s.lazy(() => frameworkMetadataSchema)),
    controlSets: s.optional(s.array(s.lazy(() => assessmentControlSetSchema))),
  },
  { additionalProperties: s.json() },
);
