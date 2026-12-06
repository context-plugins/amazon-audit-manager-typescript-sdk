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
  assessmentFrameworksRequestUpdateAssessmentFrameworkSchema,
  type AssessmentFrameworksRequestUpdateAssessmentFramework,
} from "../models/assessment-frameworks-request-update-assessment-framework.js";
import {
  assessmentFrameworksRequestSchema,
  type AssessmentFrameworksRequest,
} from "../models/assessment-frameworks-request.js";
import {
  createAssessmentFrameworkResponseSchema,
  type CreateAssessmentFrameworkResponse,
} from "../models/create-assessment-framework-response.js";
import { frameworkTypeSchema, type FrameworkType } from "../models/framework-type.js";
import {
  getAssessmentFrameworkResponseSchema,
  type GetAssessmentFrameworkResponse,
} from "../models/get-assessment-framework-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssessmentFrameworksResponseSchema,
  type ListAssessmentFrameworksResponse,
} from "../models/list-assessment-frameworks-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateAssessmentFrameworkResponseSchema,
  type UpdateAssessmentFrameworkResponse,
} from "../models/update-assessment-framework-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Frameworks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Assessment Framework
   *
   * @remarks
   * Creates a custom framework in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Frameworks.CreateAssessmentFrameworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAssessmentFramework(
    request: Frameworks.CreateAssessmentFrameworkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAssessmentFrameworkResponse, Frameworks.CreateAssessmentFrameworkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assessmentFrameworks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentFrameworksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssessmentFrameworkResponseSchema },
        errorFactory: Frameworks.CreateAssessmentFrameworkError,
      },
      options,
    );
  }

  /**
   * Delete Assessment Framework
   *
   * @remarks
   * Deletes a custom framework in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Frameworks.DeleteAssessmentFrameworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssessmentFramework(
    request: Frameworks.DeleteAssessmentFrameworkRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Frameworks.DeleteAssessmentFrameworkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/assessmentFrameworks/{frameworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "frameworkId", value: request.frameworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Frameworks.DeleteAssessmentFrameworkError,
      },
      options,
    );
  }

  /**
   * Get Assessment Framework
   *
   * @remarks
   * Gets information about a specified framework.
   *
   * @returns Success
   *
   * @throws {@link Frameworks.GetAssessmentFrameworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssessmentFramework(
    request: Frameworks.GetAssessmentFrameworkRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssessmentFrameworkResponse, Frameworks.GetAssessmentFrameworkError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessmentFrameworks/{frameworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "frameworkId", value: request.frameworkId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssessmentFrameworkResponseSchema },
        errorFactory: Frameworks.GetAssessmentFrameworkError,
      },
      options,
    );
  }

  /**
   * List Assessment Frameworks
   *
   * @remarks
   * Returns a list of the frameworks that are available in the Audit Manager framework library.
   *
   * @returns Success
   *
   * @throws {@link Frameworks.ListAssessmentFrameworksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentFrameworks(
    request: Frameworks.ListAssessmentFrameworksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssessmentFrameworksResponse, Frameworks.ListAssessmentFrameworksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessmentFrameworks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "frameworkType", value: request.frameworkType, schema: frameworkTypeSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssessmentFrameworksResponseSchema },
        errorFactory: Frameworks.ListAssessmentFrameworksError,
      },
      options,
    );
  }

  /**
   * Update Assessment Framework
   *
   * @remarks
   * Updates a custom framework in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Frameworks.UpdateAssessmentFrameworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssessmentFramework(
    request: Frameworks.UpdateAssessmentFrameworkRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssessmentFrameworkResponse, Frameworks.UpdateAssessmentFrameworkError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessmentFrameworks/{frameworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "frameworkId", value: request.frameworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentFrameworksRequestUpdateAssessmentFrameworkSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssessmentFrameworkResponseSchema },
        errorFactory: Frameworks.UpdateAssessmentFrameworkError,
      },
      options,
    );
  }
}

export namespace Frameworks {
  export type CreateAssessmentFrameworkRequest = {
    body?: AssessmentFrameworksRequest;
  };

  export class CreateAssessmentFrameworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssessmentFrameworkError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteAssessmentFrameworkRequest = {
    /** The identifier for the custom framework. */
    frameworkId: string;
  };

  export class DeleteAssessmentFrameworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssessmentFrameworkError> = [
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

  export type GetAssessmentFrameworkRequest = {
    /** The identifier for the framework. */
    frameworkId: string;
  };

  export class GetAssessmentFrameworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssessmentFrameworkError> = [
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

  export type ListAssessmentFrameworksRequest = {
    /** The type of framework, such as a standard framework or a custom framework. */
    frameworkType: FrameworkType;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListAssessmentFrameworksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentFrameworksError> = [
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

  export type UpdateAssessmentFrameworkRequest = {
    /** The unique identifier for the framework. */
    frameworkId: string;
    body?: AssessmentFrameworksRequestUpdateAssessmentFramework;
  };

  export class UpdateAssessmentFrameworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssessmentFrameworkError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
