import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The object that was changed, such as an assessment, control, or control set. */
export const ObjectType = {
  Assessment: "ASSESSMENT",
  ControlSet: "CONTROL_SET",
  Control: "CONTROL",
  Delegation: "DELEGATION",
  AssessmentReport: "ASSESSMENT_REPORT",
} as const;
export type ObjectType = (typeof ObjectType)[keyof typeof ObjectType] | (string & {});

export const objectTypeSchema: EnumSchema<ObjectType> = s.enumOf<ObjectType>(ObjectType);
