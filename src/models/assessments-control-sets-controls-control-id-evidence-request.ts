import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { manualEvidenceSchema, type ManualEvidence } from "./manual-evidence.js";

export type AssessmentsControlSetsControlsControlIdEvidenceRequest = {
  /** The list of manual evidence objects. */
  manualEvidence: ManualEvidence[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsControlSetsControlsControlIdEvidenceRequestSchema: Schema<AssessmentsControlSetsControlsControlIdEvidenceRequest> =
  s.object<AssessmentsControlSetsControlsControlIdEvidenceRequest>(
    {
      manualEvidence: s.array(s.lazy(() => manualEvidenceSchema)),
    },
    { additionalProperties: s.json() },
  );
