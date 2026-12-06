import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  getInsightsByAssessmentResponseSchema,
  type GetInsightsByAssessmentResponse,
} from "../models/get-insights-by-assessment-response.js";
import { getInsightsResponseSchema, type GetInsightsResponse } from "../models/get-insights-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssessmentControlInsightsByControlDomainResponseSchema,
  type ListAssessmentControlInsightsByControlDomainResponse,
} from "../models/list-assessment-control-insights-by-control-domain-response.js";
import {
  listControlDomainInsightsByAssessmentResponseSchema,
  type ListControlDomainInsightsByAssessmentResponse,
} from "../models/list-control-domain-insights-by-assessment-response.js";
import {
  listControlDomainInsightsResponseSchema,
  type ListControlDomainInsightsResponse,
} from "../models/list-control-domain-insights-response.js";
import {
  listControlInsightsByControlDomainResponseSchema,
  type ListControlInsightsByControlDomainResponse,
} from "../models/list-control-insights-by-control-domain-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class InsightsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Insights
   *
   * @remarks
   * Gets the latest analytics data for all your current active assessments.
   *
   * @returns Success
   *
   * @throws {@link InsightsApi.GetInsightsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInsights(options?: RequestOptions): ApiPromise<GetInsightsResponse, InsightsApi.GetInsightsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/insights"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInsightsResponseSchema },
        errorFactory: InsightsApi.GetInsightsError,
      },
      options,
    );
  }

  /**
   * Get Insights By Assessment
   *
   * @remarks
   * Gets the latest analytics data for a specific active assessment.
   *
   * @returns Success
   *
   * @throws {@link InsightsApi.GetInsightsByAssessmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInsightsByAssessment(
    request: InsightsApi.GetInsightsByAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetInsightsByAssessmentResponse, InsightsApi.GetInsightsByAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/insights/assessments/{assessmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInsightsByAssessmentResponseSchema },
        errorFactory: InsightsApi.GetInsightsByAssessmentError,
      },
      options,
    );
  }

  /**
   * List Assessment Control Insights By Control Domain
   *
   * @remarks
   * Lists the latest analytics data for controls within a specific control domain and a specific
   * active assessment. Control insights are listed only if the control belongs to the control
   * domain and assessment that was specified. Moreover, the control must have collected evidence on
   * the lastUpdated date of controlInsightsByAssessment. If neither of these conditions are met, no
   * data is listed for that control.
   *
   * @returns Success
   *
   * @throws {@link InsightsApi.ListAssessmentControlInsightsByControlDomainError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentControlInsightsByControlDomain(
    request: InsightsApi.ListAssessmentControlInsightsByControlDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAssessmentControlInsightsByControlDomainResponse,
    InsightsApi.ListAssessmentControlInsightsByControlDomainError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/insights/controls-by-assessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "controlDomainId", value: request.controlDomainId, schema: s.string() },
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssessmentControlInsightsByControlDomainResponseSchema },
        errorFactory: InsightsApi.ListAssessmentControlInsightsByControlDomainError,
      },
      options,
    );
  }

  /**
   * List Control Domain Insights
   *
   * @remarks
   * Lists the latest analytics data for control domains across all of your active assessments.
   * Audit Manager supports the control domains that are provided by Amazon Web Services Control
   * Catalog. For information about how to find a list of available control domains, see ListDomains
   * in the Amazon Web Services Control Catalog API Reference. A control domain is listed only if at
   * least one of the controls within that domain collected evidence on the lastUpdated date of
   * controlDomainInsights. If this condition isn’t met, no data is listed for that control domain.
   *
   * @returns Success
   *
   * @throws {@link InsightsApi.ListControlDomainInsightsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listControlDomainInsights(
    request: InsightsApi.ListControlDomainInsightsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListControlDomainInsightsResponse, InsightsApi.ListControlDomainInsightsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/insights/control-domains"),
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
        success: { kind: "json", schema: listControlDomainInsightsResponseSchema },
        errorFactory: InsightsApi.ListControlDomainInsightsError,
      },
      options,
    );
  }

  /**
   * List Control Domain Insights By Assessment
   *
   * @remarks
   * Lists analytics data for control domains within a specified active assessment. Audit Manager
   * supports the control domains that are provided by Amazon Web Services Control Catalog. For
   * information about how to find a list of available control domains, see ListDomains in the
   * Amazon Web Services Control Catalog API Reference. A control domain is listed only if at least
   * one of the controls within that domain collected evidence on the lastUpdated date of
   * controlDomainInsights. If this condition isn’t met, no data is listed for that domain.
   *
   * @returns Success
   *
   * @throws {@link InsightsApi.ListControlDomainInsightsByAssessmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listControlDomainInsightsByAssessment(
    request: InsightsApi.ListControlDomainInsightsByAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListControlDomainInsightsByAssessmentResponse,
    InsightsApi.ListControlDomainInsightsByAssessmentError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/insights/control-domains-by-assessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listControlDomainInsightsByAssessmentResponseSchema },
        errorFactory: InsightsApi.ListControlDomainInsightsByAssessmentError,
      },
      options,
    );
  }

  /**
   * List Control Insights By Control Domain
   *
   * @remarks
   * Lists the latest analytics data for controls within a specific control domain across all active
   * assessments. Control insights are listed only if the control belongs to the control domain that
   * was specified and the control collected evidence on the lastUpdated date of
   * controlInsightsMetadata. If neither of these conditions are met, no data is listed for that
   * control.
   *
   * @returns Success
   *
   * @throws {@link InsightsApi.ListControlInsightsByControlDomainError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listControlInsightsByControlDomain(
    request: InsightsApi.ListControlInsightsByControlDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListControlInsightsByControlDomainResponse,
    InsightsApi.ListControlInsightsByControlDomainError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/insights/controls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "controlDomainId", value: request.controlDomainId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listControlInsightsByControlDomainResponseSchema },
        errorFactory: InsightsApi.ListControlInsightsByControlDomainError,
      },
      options,
    );
  }
}

export namespace InsightsApi {
  export class GetInsightsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInsightsError> = [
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

  export type GetInsightsByAssessmentRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
  };

  export class GetInsightsByAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInsightsByAssessmentError> = [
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

  export type ListAssessmentControlInsightsByControlDomainRequest = {
    /**
     * The unique identifier for the control domain. Audit Manager supports the control domains that
     * are provided by Amazon Web Services Control Catalog. For information about how to find a list
     * of available control domains, see ListDomains in the Amazon Web Services Control Catalog API
     * Reference.
     */
    controlDomainId: string;
    /** The unique identifier for the active assessment. */
    assessmentId: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListAssessmentControlInsightsByControlDomainError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentControlInsightsByControlDomainError> = [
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

  export type ListControlDomainInsightsRequest = {
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListControlDomainInsightsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListControlDomainInsightsError> = [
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

  export type ListControlDomainInsightsByAssessmentRequest = {
    /** The unique identifier for the active assessment. */
    assessmentId: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListControlDomainInsightsByAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListControlDomainInsightsByAssessmentError> = [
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

  export type ListControlInsightsByControlDomainRequest = {
    /**
     * The unique identifier for the control domain. Audit Manager supports the control domains that
     * are provided by Amazon Web Services Control Catalog. For information about how to find a list
     * of available control domains, see ListDomains in the Amazon Web Services Control Catalog API
     * Reference.
     */
    controlDomainId: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListControlInsightsByControlDomainError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListControlInsightsByControlDomainError> = [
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
}
