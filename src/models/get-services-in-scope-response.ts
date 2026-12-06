import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceMetadataSchema, type ServiceMetadata } from "./service-metadata.js";

export type GetServicesInScopeResponse = {
  /** The metadata that's associated with the Amazon Web Services service. */
  serviceMetadata?: ServiceMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServicesInScopeResponseSchema: Schema<GetServicesInScopeResponse> =
  s.object<GetServicesInScopeResponse>(
    {
      serviceMetadata: s.optional(s.array(s.lazy(() => serviceMetadataSchema))),
    },
    { additionalProperties: s.json() },
  );
