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
  assessmentsDelegationsRequestBatchDeleteDelegationByAssessmentSchema,
  type AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment,
} from "../models/assessments-delegations-request-batch-delete-delegation-by-assessment.js";
import {
  assessmentsDelegationsRequestSchema,
  type AssessmentsDelegationsRequest,
} from "../models/assessments-delegations-request.js";
import {
  batchCreateDelegationByAssessmentResponseSchema,
  type BatchCreateDelegationByAssessmentResponse,
} from "../models/batch-create-delegation-by-assessment-response.js";
import {
  batchDeleteDelegationByAssessmentResponseSchema,
  type BatchDeleteDelegationByAssessmentResponse,
} from "../models/batch-delete-delegation-by-assessment-response.js";
import {
  getDelegationsResponseSchema,
  type GetDelegationsResponse,
} from "../models/get-delegations-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Delegations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Delegation By Assessment
   *
   * @remarks
   * Creates a batch of delegations for an assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Delegations.BatchCreateDelegationByAssessmentApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchCreateDelegationByAssessment(
    request: Delegations.BatchCreateDelegationByAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchCreateDelegationByAssessmentResponse,
    Delegations.BatchCreateDelegationByAssessmentApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/delegations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsDelegationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchCreateDelegationByAssessmentResponseSchema },
        errorFactory: Delegations.BatchCreateDelegationByAssessmentApiError,
      },
      options,
    );
  }

  /**
   * Batch Delete Delegation By Assessment
   *
   * @remarks
   * Deletes a batch of delegations for an assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Delegations.BatchDeleteDelegationByAssessmentApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteDelegationByAssessment(
    request: Delegations.BatchDeleteDelegationByAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchDeleteDelegationByAssessmentResponse,
    Delegations.BatchDeleteDelegationByAssessmentApiError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/delegations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => assessmentsDelegationsRequestBatchDeleteDelegationByAssessmentSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteDelegationByAssessmentResponseSchema },
        errorFactory: Delegations.BatchDeleteDelegationByAssessmentApiError,
      },
      options,
    );
  }

  /**
   * Get Delegations
   *
   * @remarks
   * Gets a list of delegations from an audit owner to a delegate.
   *
   * @returns Success
   *
   * @throws {@link Delegations.GetDelegationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDelegations(
    request: Delegations.GetDelegationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetDelegationsResponse, Delegations.GetDelegationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/delegations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDelegationsResponseSchema },
        errorFactory: Delegations.GetDelegationsError,
      },
      options,
    );
  }
}

export namespace Delegations {
  export type BatchCreateDelegationByAssessmentRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsDelegationsRequest;
  };

  export class BatchCreateDelegationByAssessmentApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateDelegationByAssessmentApiError> = [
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

  export type BatchDeleteDelegationByAssessmentRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment;
  };

  export class BatchDeleteDelegationByAssessmentApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteDelegationByAssessmentApiError> = [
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

  export type GetDelegationsRequest = {
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class GetDelegationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDelegationsError> = [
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
