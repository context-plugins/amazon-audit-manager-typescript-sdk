import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backfillStatusSchema, type BackfillStatus } from "./backfill-status.js";
import { enablementStatusSchema, type EnablementStatus } from "./enablement-status.js";

export type EvidenceFinderEnablement = {
  /**
   * The Amazon Resource Name (ARN) of the CloudTrail Lake event data store that’s used by evidence
   * finder. The event data store is the lake of evidence data that evidence finder runs queries
   * against.
   */
  eventDataStoreArn?: string;
  /**
   * The current status of the evidence finder feature and the related event data store.
   * ENABLE_IN_PROGRESS means that you requested to enable evidence finder. An event data store is
   * currently being created to support evidence finder queries. ENABLED means that an event data
   * store was successfully created and evidence finder is enabled. We recommend that you wait 7
   * days until the event data store is backfilled with your past two years’ worth of evidence data.
   * You can use evidence finder in the meantime, but not all data might be available until the
   * backfill is complete. DISABLE_IN_PROGRESS means th
   */
  enablementStatus?: EnablementStatus;
  /**
   * The current status of the evidence data backfill process. The backfill starts after you enable
   * evidence finder. During this task, Audit Manager populates an event data store with your past
   * two years’ worth of evidence data so that your evidence can be queried. NOT_STARTED means that
   * the backfill hasn’t started yet. IN_PROGRESS means that the backfill is in progress. This can
   * take up to 7 days to complete, depending on the amount of evidence data. COMPLETED means that
   * the backfill is complete. All of your past evidence is now queryable.
   */
  backfillStatus?: BackfillStatus;
  /** Represents any errors that occurred when enabling or disabling evidence finder. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evidenceFinderEnablementSchema: Schema<EvidenceFinderEnablement> =
  s.object<EvidenceFinderEnablement>(
    {
      eventDataStoreArn: s.optional(s.string()),
      enablementStatus: s.optional(s.lazy(() => enablementStatusSchema)),
      backfillStatus: s.optional(s.lazy(() => backfillStatusSchema)),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
