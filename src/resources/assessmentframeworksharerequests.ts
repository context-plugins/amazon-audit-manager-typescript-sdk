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
  assessmentFrameworkShareRequestsRequestSchema,
  type AssessmentFrameworkShareRequestsRequest,
} from "../models/assessment-framework-share-requests-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssessmentFrameworkShareRequestsResponseSchema,
  type ListAssessmentFrameworkShareRequestsResponse,
} from "../models/list-assessment-framework-share-requests-response.js";
import { requestTypeSchema, type RequestType } from "../models/request-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateAssessmentFrameworkShareResponseSchema,
  type UpdateAssessmentFrameworkShareResponse,
} from "../models/update-assessment-framework-share-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Assessmentframeworksharerequests {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Assessment Framework Share
   *
   * @remarks
   * Deletes a share request for a custom framework in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssessmentFrameworkShare(
    request: Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/assessmentFrameworkShareRequests/{requestId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "requestId", value: request.requestId, schema: s.string() }],
        query: [{ name: "requestType", value: request.requestType, schema: requestTypeSchema }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError,
      },
      options,
    );
  }

  /**
   * List Assessment Framework Share Requests
   *
   * @remarks
   * Returns a list of sent or received share requests for custom frameworks in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentFrameworkShareRequests(
    request: Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAssessmentFrameworkShareRequestsResponse,
    Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessmentFrameworkShareRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "requestType", value: request.requestType, schema: requestTypeSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssessmentFrameworkShareRequestsResponseSchema },
        errorFactory: Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError,
      },
      options,
    );
  }

  /**
   * Update Assessment Framework Share
   *
   * @remarks
   * Updates a share request for a custom framework in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssessmentFrameworkShare(
    request: Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateAssessmentFrameworkShareResponse,
    Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessmentFrameworkShareRequests/{requestId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "requestId", value: request.requestId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentFrameworkShareRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssessmentFrameworkShareResponseSchema },
        errorFactory: Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError,
      },
      options,
    );
  }
}

export namespace Assessmentframeworksharerequests {
  export type DeleteAssessmentFrameworkShareRequest = {
    /** The unique identifier for the share request to be deleted. */
    requestId: string;
    /** Specifies whether the share request is a sent request or a received request. */
    requestType: RequestType;
  };

  export class DeleteAssessmentFrameworkShareError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssessmentFrameworkShareError> = [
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

  export type ListAssessmentFrameworkShareRequestsRequest = {
    /** Specifies whether the share request is a sent request or a received request. */
    requestType: RequestType;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListAssessmentFrameworkShareRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentFrameworkShareRequestsError> = [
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

  export type UpdateAssessmentFrameworkShareRequest = {
    /** The unique identifier for the share request. */
    requestId: string;
    body?: AssessmentFrameworkShareRequestsRequest;
  };

  export class UpdateAssessmentFrameworkShareError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssessmentFrameworkShareError> = [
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
