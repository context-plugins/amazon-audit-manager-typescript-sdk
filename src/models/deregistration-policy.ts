import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteResourcesSchema, type DeleteResources } from "./delete-resources.js";

export type DeregistrationPolicy = {
  /**
   * Specifies which Audit Manager data will be deleted when you deregister Audit Manager. If you
   * set the value to ALL, all of your data is deleted within seven days of deregistration. If you
   * set the value to DEFAULT, none of your data is deleted at the time of deregistration. However,
   * keep in mind that the Audit Manager data retention policy still applies. As a result, any
   * evidence data will be deleted two years after its creation date. Your other Audit Manager
   * resources will continue to exist indefinitely.
   */
  deleteResources?: DeleteResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregistrationPolicySchema: Schema<DeregistrationPolicy> = s.object<DeregistrationPolicy>(
  {
    deleteResources: s.optional(s.lazy(() => deleteResourcesSchema)),
  },
  { additionalProperties: s.json() },
);
