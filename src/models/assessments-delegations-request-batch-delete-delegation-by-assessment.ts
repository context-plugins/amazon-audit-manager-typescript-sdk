import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment = {
  /** The identifiers for the delegations. */
  delegationIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentsDelegationsRequestBatchDeleteDelegationByAssessmentSchema: Schema<AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment> =
  s.object<AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment>(
    {
      delegationIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
