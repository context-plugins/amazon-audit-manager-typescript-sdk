import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegationMetadataSchema, type DelegationMetadata } from "./delegation-metadata.js";

export type GetDelegationsResponse = {
  /** The list of delegations that the GetDelegations API returned. */
  delegations?: DelegationMetadata[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDelegationsResponseSchema: Schema<GetDelegationsResponse> = s.object<GetDelegationsResponse>(
  {
    delegations: s.optional(s.array(s.lazy(() => delegationMetadataSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
