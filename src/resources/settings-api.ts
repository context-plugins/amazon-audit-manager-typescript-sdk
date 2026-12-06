import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { attributeSchema, type Attribute } from "../models/attribute.js";
import { getSettingsResponseSchema, type GetSettingsResponse } from "../models/get-settings-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { settingsRequestSchema, type SettingsRequest } from "../models/settings-request.js";
import {
  updateSettingsResponseSchema,
  type UpdateSettingsResponse,
} from "../models/update-settings-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class SettingsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Settings
   *
   * @remarks
   * Gets the settings for a specified Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link SettingsApi.GetSettingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSettings(
    request: SettingsApi.GetSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSettingsResponse, SettingsApi.GetSettingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/settings/{attribute}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "attribute", value: request.attribute, schema: attributeSchema }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSettingsResponseSchema },
        errorFactory: SettingsApi.GetSettingsError,
      },
      options,
    );
  }

  /**
   * Update Settings
   *
   * @remarks
   * Updates Audit Manager settings for the current account.
   *
   * @returns Success
   *
   * @throws {@link SettingsApi.UpdateSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSettings(
    request: SettingsApi.UpdateSettingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateSettingsResponse, SettingsApi.UpdateSettingsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/settings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => settingsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: updateSettingsResponseSchema },
        errorFactory: SettingsApi.UpdateSettingsError,
      },
      options,
    );
  }
}

export namespace SettingsApi {
  export type GetSettingsRequest = {
    /** The list of setting attribute enum values. */
    attribute: Attribute;
  };

  export class GetSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSettingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
    ];
  }

  export type UpdateSettingsRequest = {
    body?: SettingsRequest;
  };

  export class UpdateSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSettingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
