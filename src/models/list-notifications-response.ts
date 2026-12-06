import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSchema, type Notification } from "./notification.js";

export type ListNotificationsResponse = {
  /** The returned list of notifications. */
  notifications?: Notification[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotificationsResponseSchema: Schema<ListNotificationsResponse> =
  s.object<ListNotificationsResponse>(
    {
      notifications: s.optional(s.array(s.lazy(() => notificationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
