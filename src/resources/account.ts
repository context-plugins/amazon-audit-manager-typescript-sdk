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
import {
  accountDeregisterOrganizationAdminAccountRequestSchema,
  type AccountDeregisterOrganizationAdminAccountRequest,
} from "../models/account-deregister-organization-admin-account-request.js";
import {
  accountRegisterAccountRequestSchema,
  type AccountRegisterAccountRequest,
} from "../models/account-register-account-request.js";
import {
  accountRegisterOrganizationAdminAccountRequestSchema,
  type AccountRegisterOrganizationAdminAccountRequest,
} from "../models/account-register-organization-admin-account-request.js";
import {
  deregisterAccountResponseSchema,
  type DeregisterAccountResponse,
} from "../models/deregister-account-response.js";
import {
  getAccountStatusResponseSchema,
  type GetAccountStatusResponse,
} from "../models/get-account-status-response.js";
import {
  getOrganizationAdminAccountResponseSchema,
  type GetOrganizationAdminAccountResponse,
} from "../models/get-organization-admin-account-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  registerAccountResponseSchema,
  type RegisterAccountResponse,
} from "../models/register-account-response.js";
import {
  registerOrganizationAdminAccountResponseSchema,
  type RegisterOrganizationAdminAccountResponse,
} from "../models/register-organization-admin-account-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Account {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Account
   *
   * @remarks
   * Deregisters an account in Audit Manager. Before you deregister, you can use the UpdateSettings
   * API operation to set your preferred data retention policy. By default, Audit Manager retains
   * your data. If you want to delete your data, you can use the DeregistrationPolicy attribute to
   * request the deletion of your data. For more information about data retention, see Data
   * Protection in the Audit Manager User Guide.
   *
   * @returns Success
   *
   * @throws {@link Account.DeregisterAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterAccount(
    options?: RequestOptions,
  ): ApiPromise<DeregisterAccountResponse, Account.DeregisterAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/account/deregisterAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deregisterAccountResponseSchema },
        errorFactory: Account.DeregisterAccountError,
      },
      options,
    );
  }

  /**
   * Deregister Organization Admin Account
   *
   * @remarks
   * Removes the specified Amazon Web Services account as a delegated administrator for Audit
   * Manager. When you remove a delegated administrator from your Audit Manager settings, you
   * continue to have access to the evidence that you previously collected under that account. This
   * is also the case when you deregister a delegated administrator from Organizations. However,
   * Audit Manager stops collecting and attaching evidence to that delegated administrator account
   * moving forward. Keep in mind the following cleanup task if you use evidence finder: Before you
   * use your management account to remove a delegated administrator, make sure that the current
   * delegated administrator account signs in to Audit Manager and disables evidence finder first.
   * Disabling evidence finder automatically deletes the event data store that was created in their
   * account when they enabled evidence finder. If this task isn’t completed, the event data store
   * remains in their account. In this case, we recommend that the original delegated administrator
   * goes to CloudTrail Lake and manually deletes the event data store. This cleanup task is
   * necessary to ensure that you don't end up with multiple event data stores. Audit Manager
   *
   * @returns Success
   *
   * @throws {@link Account.DeregisterOrganizationAdminAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterOrganizationAdminAccount(
    request: Account.DeregisterOrganizationAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Account.DeregisterOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/account/deregisterOrganizationAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountDeregisterOrganizationAdminAccountRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Account.DeregisterOrganizationAdminAccountError,
      },
      options,
    );
  }

  /**
   * Get Account Status
   *
   * @remarks
   * Gets the registration status of an account in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Account.GetAccountStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAccountStatus(
    options?: RequestOptions,
  ): ApiPromise<GetAccountStatusResponse, Account.GetAccountStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/account/status"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAccountStatusResponseSchema },
        errorFactory: Account.GetAccountStatusError,
      },
      options,
    );
  }

  /**
   * Get Organization Admin Account
   *
   * @remarks
   * Gets the name of the delegated Amazon Web Services administrator account for a specified
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Account.GetOrganizationAdminAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOrganizationAdminAccount(
    options?: RequestOptions,
  ): ApiPromise<GetOrganizationAdminAccountResponse, Account.GetOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/account/organizationAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrganizationAdminAccountResponseSchema },
        errorFactory: Account.GetOrganizationAdminAccountError,
      },
      options,
    );
  }

  /**
   * Register Account
   *
   * @remarks
   * Enables Audit Manager for the specified Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Account.RegisterAccountError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerAccount(
    request: Account.RegisterAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterAccountResponse, Account.RegisterAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/account/registerAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountRegisterAccountRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerAccountResponseSchema },
        errorFactory: Account.RegisterAccountError,
      },
      options,
    );
  }

  /**
   * Register Organization Admin Account
   *
   * @remarks
   * Enables an Amazon Web Services account within the organization as the delegated administrator
   * for Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Account.RegisterOrganizationAdminAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerOrganizationAdminAccount(
    request: Account.RegisterOrganizationAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterOrganizationAdminAccountResponse, Account.RegisterOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/account/registerOrganizationAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountRegisterOrganizationAdminAccountRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerOrganizationAdminAccountResponseSchema },
        errorFactory: Account.RegisterOrganizationAdminAccountError,
      },
      options,
    );
  }
}

export namespace Account {
  export class DeregisterAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeregisterOrganizationAdminAccountRequest = {
    body?: AccountDeregisterOrganizationAdminAccountRequest;
  };

  export class DeregisterOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterOrganizationAdminAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export class GetAccountStatusError extends ApiError {
    declare readonly payload: Declared<"internalServerException", InternalServerException> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountStatusError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
    ];
  }

  export class GetOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrganizationAdminAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RegisterAccountRequest = {
    body?: AccountRegisterAccountRequest;
  };

  export class RegisterAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RegisterOrganizationAdminAccountRequest = {
    body?: AccountRegisterOrganizationAdminAccountRequest;
  };

  export class RegisterOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterOrganizationAdminAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
