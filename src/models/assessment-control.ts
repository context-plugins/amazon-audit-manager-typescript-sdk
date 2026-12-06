import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlCommentSchema, type ControlComment } from "./control-comment.js";
import { responseSchema, type Response } from "./response.js";
import { statusAssessmentControlSchema, type StatusAssessmentControl } from "./status-assessment-control.js";

export type AssessmentControl = {
  /** The identifier for the control. */
  id?: string;
  /** The name of the control. */
  name?: string;
  /** The description of the control. */
  description?: string;
  /** The status of the control. */
  status?: StatusAssessmentControl;
  /** The response of the control. */
  response?: Response;
  /** The list of comments that's attached to the control. */
  comments?: ControlComment[];
  /** The list of data sources for the evidence. */
  evidenceSources?: string[];
  /** The amount of evidence that's collected for the control. */
  evidenceCount?: number;
  /** The amount of evidence in the assessment report. */
  assessmentReportEvidenceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentControlSchema: Schema<AssessmentControl> = s.object<AssessmentControl>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAssessmentControlSchema)),
    response: s.optional(s.lazy(() => responseSchema)),
    comments: s.optional(s.array(s.lazy(() => controlCommentSchema))),
    evidenceSources: s.optional(s.array(s.string())),
    evidenceCount: s.optional(s.int()),
    assessmentReportEvidenceCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
