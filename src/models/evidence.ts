import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";

export type Evidence = {
  /** The data source where the evidence was collected from. */
  dataSource?: string;
  /** The identifier for the Amazon Web Services account. */
  evidenceAwsAccountId?: string;
  /** The timestamp that represents when the evidence was collected. */
  time?: Date;
  /** The Amazon Web Services service that the evidence is collected from. */
  eventSource?: string;
  /** The name of the evidence event. */
  eventName?: string;
  /** The type of automated evidence. */
  evidenceByType?: string;
  /** The list of resources that are assessed to generate the evidence. */
  resourcesIncluded?: Resource[];
  /**
   * The names and values that are used by the evidence event. This includes an attribute name (such
   * as allowUsersToChangePassword) and value (such as true or false).
   */
  attributes?: Record<string, string>;
  /** The unique identifier for the user or role that's associated with the evidence. */
  iamId?: string;
  /**
   * The evaluation status for automated evidence that falls under the compliance check category.
   * Audit Manager classes evidence as non-compliant if Security Hub CSPM reports a Fail result, or
   * if Config reports a Non-compliant result. Audit Manager classes evidence as compliant if
   * Security Hub CSPM reports a Pass result, or if Config reports a Compliant result. If a
   * compliance check isn't available or applicable, then no compliance evaluation can be made for
   * that evidence. This is the case if the evidence uses Config or Security Hub CSPM as the
   * underlying data source type, but those services aren't
   */
  complianceCheck?: string;
  /**
   * The Amazon Web Services account that the evidence is collected from, and its organization path.
   */
  awsOrganization?: string;
  /** The identifier for the Amazon Web Services account. */
  awsAccountId?: string;
  /** The identifier for the folder that the evidence is stored in. */
  evidenceFolderId?: string;
  /** The identifier for the evidence. */
  id?: string;
  /** Specifies whether the evidence is included in the assessment report. */
  assessmentReportSelection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evidenceSchema: Schema<Evidence> = s.object<Evidence>(
  {
    dataSource: s.optional(s.string()),
    evidenceAwsAccountId: s.optional(s.string()),
    time: s.optional(s.dateTime()),
    eventSource: s.optional(s.string()),
    eventName: s.optional(s.string()),
    evidenceByType: s.optional(s.string()),
    resourcesIncluded: s.optional(s.array(s.lazy(() => resourceSchema))),
    attributes: s.optional(s.record(s.string(), s.string())),
    iamId: s.optional(s.string()),
    complianceCheck: s.optional(s.string()),
    awsOrganization: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    evidenceFolderId: s.optional(s.string()),
    id: s.optional(s.string()),
    assessmentReportSelection: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
