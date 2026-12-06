import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Notification = {
  /** The unique identifier for the notification. */
  id?: string;
  /** The identifier for the assessment. */
  assessmentId?: string;
  /** The name of the related assessment. */
  assessmentName?: string;
  /** The identifier for the control set. */
  controlSetId?: string;
  /** Specifies the name of the control set that the notification is about. */
  controlSetName?: string;
  /** The description of the notification. */
  description?: string;
  /** The time when the notification was sent. */
  eventTime?: Date;
  /** The sender of the notification. */
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSchema: Schema<Notification> = s.object<Notification>(
  {
    id: s.optional(s.string()),
    assessmentId: s.optional(s.string()),
    assessmentName: s.optional(s.string()),
    controlSetId: s.optional(s.string()),
    controlSetName: s.optional(s.string()),
    description: s.optional(s.string()),
    eventTime: s.optional(s.dateTime()),
    source: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
