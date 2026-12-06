import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Attribute = {
  All: "ALL",
  IsAwsOrgEnabled: "IS_AWS_ORG_ENABLED",
  SnsTopic: "SNS_TOPIC",
  DefaultAssessmentReportsDestination: "DEFAULT_ASSESSMENT_REPORTS_DESTINATION",
  DefaultProcessOwners: "DEFAULT_PROCESS_OWNERS",
  EvidenceFinderEnablement: "EVIDENCE_FINDER_ENABLEMENT",
  DeregistrationPolicy: "DEREGISTRATION_POLICY",
  DefaultExportDestination: "DEFAULT_EXPORT_DESTINATION",
} as const;
export type Attribute = (typeof Attribute)[keyof typeof Attribute] | (string & {});

export const attributeSchema: EnumSchema<Attribute> = s.enumOf<Attribute>(Attribute);
