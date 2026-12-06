import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the evidence finder feature and the related event data store.
 * ENABLE_IN_PROGRESS means that you requested to enable evidence finder. An event data store is
 * currently being created to support evidence finder queries. ENABLED means that an event data
 * store was successfully created and evidence finder is enabled. We recommend that you wait 7 days
 * until the event data store is backfilled with your past two years’ worth of evidence data. You
 * can use evidence finder in the meantime, but not all data might be available until the backfill
 * is complete. DISABLE_IN_PROGRESS means th
 */
export const EnablementStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnableInProgress: "ENABLE_IN_PROGRESS",
  DisableInProgress: "DISABLE_IN_PROGRESS",
} as const;
export type EnablementStatus = (typeof EnablementStatus)[keyof typeof EnablementStatus] | (string & {});

export const enablementStatusSchema: EnumSchema<EnablementStatus> =
  s.enumOf<EnablementStatus>(EnablementStatus);
