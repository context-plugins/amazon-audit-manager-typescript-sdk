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
  assessmentsRequestUpdateAssessmentSchema,
  type AssessmentsRequestUpdateAssessment,
} from "../models/assessments-request-update-assessment.js";
import { assessmentsRequestSchema, type AssessmentsRequest } from "../models/assessments-request.js";
import {
  assessmentsStatusRequestSchema,
  type AssessmentsStatusRequest,
} from "../models/assessments-status-request.js";
import {
  createAssessmentResponseSchema,
  type CreateAssessmentResponse,
} from "../models/create-assessment-response.js";
import {
  getAssessmentResponseSchema,
  type GetAssessmentResponse,
} from "../models/get-assessment-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssessmentsResponseSchema,
  type ListAssessmentsResponse,
} from "../models/list-assessments-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListAssessmentsSchema,
  type StatusListAssessments,
} from "../models/status-list-assessments.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAssessmentResponseSchema,
  type UpdateAssessmentResponse,
} from "../models/update-assessment-response.js";
import {
  updateAssessmentStatusResponseSchema,
  type UpdateAssessmentStatusResponse,
} from "../models/update-assessment-status-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Assessments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Assessment
   *
   * @remarks
   * Creates an assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessments.CreateAssessmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAssessment(
    request: Assessments.CreateAssessmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAssessmentResponse, Assessments.CreateAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assessments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssessmentResponseSchema },
        errorFactory: Assessments.CreateAssessmentError,
      },
      options,
    );
  }

  /**
   * Delete Assessment
   *
   * @remarks
   * Deletes an assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessments.DeleteAssessmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssessment(
    request: Assessments.DeleteAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Assessments.DeleteAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Assessments.DeleteAssessmentError,
      },
      options,
    );
  }

  /**
   * Get Assessment
   *
   * @remarks
   * Gets information about a specified assessment.
   *
   * @returns Success
   *
   * @throws {@link Assessments.GetAssessmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssessment(
    request: Assessments.GetAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssessmentResponse, Assessments.GetAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssessmentResponseSchema },
        errorFactory: Assessments.GetAssessmentError,
      },
      options,
    );
  }

  /**
   * List Assessments
   *
   * @remarks
   * Returns a list of current and past assessments from Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessments.ListAssessmentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessments(
    request: Assessments.ListAssessmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAssessmentsResponse, Assessments.ListAssessmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListAssessmentsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssessmentsResponseSchema },
        errorFactory: Assessments.ListAssessmentsError,
      },
      options,
    );
  }

  /**
   * Update Assessment
   *
   * @remarks
   * Edits an Audit Manager assessment.
   *
   * @returns Success
   *
   * @throws {@link Assessments.UpdateAssessmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssessment(
    request: Assessments.UpdateAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssessmentResponse, Assessments.UpdateAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsRequestUpdateAssessmentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssessmentResponseSchema },
        errorFactory: Assessments.UpdateAssessmentError,
      },
      options,
    );
  }

  /**
   * Update Assessment Status
   *
   * @remarks
   * Updates the status of an assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Assessments.UpdateAssessmentStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssessmentStatus(
    request: Assessments.UpdateAssessmentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssessmentStatusResponse, Assessments.UpdateAssessmentStatusError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/status"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssessmentStatusResponseSchema },
        errorFactory: Assessments.UpdateAssessmentStatusError,
      },
      options,
    );
  }
}

export namespace Assessments {
  export type CreateAssessmentRequest = {
    body?: AssessmentsRequest;
  };

  export class CreateAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssessmentError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteAssessmentRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
  };

  export class DeleteAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssessmentError> = [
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

  export type GetAssessmentRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
  };

  export class GetAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssessmentError> = [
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

  export type ListAssessmentsRequest = {
    /** The current status of the assessment. */
    status?: StatusListAssessments;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListAssessmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentsError> = [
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

  export type UpdateAssessmentRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsRequestUpdateAssessment;
  };

  export class UpdateAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssessmentError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAssessmentStatusRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsStatusRequest;
  };

  export class UpdateAssessmentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssessmentStatusError> = [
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
