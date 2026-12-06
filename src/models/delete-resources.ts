import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies which Audit Manager data will be deleted when you deregister Audit Manager. If you set
 * the value to ALL, all of your data is deleted within seven days of deregistration. If you set the
 * value to DEFAULT, none of your data is deleted at the time of deregistration. However, keep in
 * mind that the Audit Manager data retention policy still applies. As a result, any evidence data
 * will be deleted two years after its creation date. Your other Audit Manager resources will
 * continue to exist indefinitely.
 */
export const DeleteResources = {
  All: "ALL",
  Default: "DEFAULT",
} as const;
export type DeleteResources = (typeof DeleteResources)[keyof typeof DeleteResources] | (string & {});

export const deleteResourcesSchema: EnumSchema<DeleteResources> = s.enumOf<DeleteResources>(DeleteResources);
