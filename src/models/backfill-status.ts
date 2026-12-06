import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the evidence data backfill process. The backfill starts after you enable
 * evidence finder. During this task, Audit Manager populates an event data store with your past two
 * years’ worth of evidence data so that your evidence can be queried. NOT_STARTED means that the
 * backfill hasn’t started yet. IN_PROGRESS means that the backfill is in progress. This can take up
 * to 7 days to complete, depending on the amount of evidence data. COMPLETED means that the
 * backfill is complete. All of your past evidence is now queryable.
 */
export const BackfillStatus = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
} as const;
export type BackfillStatus = (typeof BackfillStatus)[keyof typeof BackfillStatus] | (string & {});

export const backfillStatusSchema: EnumSchema<BackfillStatus> = s.enumOf<BackfillStatus>(BackfillStatus);
