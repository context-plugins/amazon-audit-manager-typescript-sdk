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
  assessmentsReportsRequestSchema,
  type AssessmentsReportsRequest,
} from "../models/assessments-reports-request.js";
import {
  createAssessmentReportResponseSchema,
  type CreateAssessmentReportResponse,
} from "../models/create-assessment-report-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssessmentReportsResponseSchema,
  type ListAssessmentReportsResponse,
} from "../models/list-assessment-reports-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Reports {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Assessment Report
   *
   * @remarks
   * Creates an assessment report for the specified assessment.
   *
   * @returns Success
   *
   * @throws {@link Reports.CreateAssessmentReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAssessmentReport(
    request: Reports.CreateAssessmentReportRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAssessmentReportResponse, Reports.CreateAssessmentReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/reports"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsReportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssessmentReportResponseSchema },
        errorFactory: Reports.CreateAssessmentReportError,
      },
      options,
    );
  }

  /**
   * Delete Assessment Report
   *
   * @remarks
   * Deletes an assessment report in Audit Manager. When you run the DeleteAssessmentReport
   * operation, Audit Manager attempts to delete the following data: The specified assessment report
   * that’s stored in your S3 bucket The associated metadata that’s stored in Audit Manager If Audit
   * Manager can’t access the assessment report in your S3 bucket, the report isn’t deleted. In this
   * event, the DeleteAssessmentReport operation doesn’t fail. Instead, it proceeds to delete the
   * associated metadata only. You must then delete the assessment report from the S3 bucket
   * yourself. This scenario happens when Audit Manager receives a 403 (Forbidden) or 404 (Not
   * Found) error from Amazon S3. To avoid this, make sure that your S3 bucket is available, and
   * that you configured the correct permissions for Audit Manager to delete resources in your S3
   * bucket. For an example permissions policy that you can use, see Assessment report destination
   * permissions in the Audit Manager User Guide. For information about the issues that could cause
   * a 403 (Forbidden) or 404 (Not Found) error from Amazon S3, see List of Error Codes in the
   * Amazon Simple Storage Service API Reference.
   *
   * @returns Success
   *
   * @throws {@link Reports.DeleteAssessmentReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssessmentReport(
    request: Reports.DeleteAssessmentReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Reports.DeleteAssessmentReportError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/reports/{assessmentReportId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "assessmentReportId", value: request.assessmentReportId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Reports.DeleteAssessmentReportError,
      },
      options,
    );
  }

  /**
   * List Assessment Reports
   *
   * @remarks
   * Returns a list of assessment reports created in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Reports.ListAssessmentReportsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentReports(
    request: Reports.ListAssessmentReportsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAssessmentReportsResponse, Reports.ListAssessmentReportsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessmentReports"),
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
        success: { kind: "json", schema: listAssessmentReportsResponseSchema },
        errorFactory: Reports.ListAssessmentReportsError,
      },
      options,
    );
  }
}

export namespace Reports {
  export type CreateAssessmentReportRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsReportsRequest;
  };

  export class CreateAssessmentReportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssessmentReportError> = [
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

  export type DeleteAssessmentReportRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The unique identifier for the assessment report. */
    assessmentReportId: string;
  };

  export class DeleteAssessmentReportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssessmentReportError> = [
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

  export type ListAssessmentReportsRequest = {
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListAssessmentReportsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentReportsError> = [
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
