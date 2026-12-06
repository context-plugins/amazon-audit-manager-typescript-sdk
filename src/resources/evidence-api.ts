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
  assessmentsControlSetsControlsControlIdEvidenceRequestSchema,
  type AssessmentsControlSetsControlsControlIdEvidenceRequest,
} from "../models/assessments-control-sets-controls-control-id-evidence-request.js";
import {
  batchImportEvidenceToAssessmentControlResponseSchema,
  type BatchImportEvidenceToAssessmentControlResponse,
} from "../models/batch-import-evidence-to-assessment-control-response.js";
import {
  getEvidenceByEvidenceFolderResponseSchema,
  type GetEvidenceByEvidenceFolderResponse,
} from "../models/get-evidence-by-evidence-folder-response.js";
import {
  getEvidenceFoldersByAssessmentControlResponseSchema,
  type GetEvidenceFoldersByAssessmentControlResponse,
} from "../models/get-evidence-folders-by-assessment-control-response.js";
import { getEvidenceResponseSchema, type GetEvidenceResponse } from "../models/get-evidence-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class EvidenceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Import Evidence To Assessment Control
   *
   * @remarks
   * Adds one or more pieces of evidence to a control in an Audit Manager assessment. You can import
   * manual evidence from any S3 bucket by specifying the S3 URI of the object. You can also upload
   * a file from your browser, or enter plain text in response to a risk assessment question. The
   * following restrictions apply to this action: manualEvidence can be only one of the following:
   * evidenceFileName, s3ResourcePath, or textResponse Maximum size of an individual evidence file:
   * 100 MB Number of daily manual evidence uploads per control: 100 Supported file formats: See
   * Supported file types for manual evidence in the Audit Manager User Guide For more information
   * about Audit Manager service restrictions, see Quotas and restrictions for Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link EvidenceApi.BatchImportEvidenceToAssessmentControlApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchImportEvidenceToAssessmentControl(
    request: EvidenceApi.BatchImportEvidenceToAssessmentControlRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchImportEvidenceToAssessmentControlResponse,
    EvidenceApi.BatchImportEvidenceToAssessmentControlApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "controlSetId", value: request.controlSetId, schema: s.string() },
          { name: "controlId", value: request.controlId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsControlSetsControlsControlIdEvidenceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchImportEvidenceToAssessmentControlResponseSchema },
        errorFactory: EvidenceApi.BatchImportEvidenceToAssessmentControlApiError,
      },
      options,
    );
  }

  /**
   * Get Evidence
   *
   * @remarks
   * Gets information about a specified evidence item.
   *
   * @returns Success
   *
   * @throws {@link EvidenceApi.GetEvidenceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidence(
    request: EvidenceApi.GetEvidenceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvidenceResponse, EvidenceApi.GetEvidenceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "controlSetId", value: request.controlSetId, schema: s.string() },
          { name: "evidenceFolderId", value: request.evidenceFolderId, schema: s.string() },
          { name: "evidenceId", value: request.evidenceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvidenceResponseSchema },
        errorFactory: EvidenceApi.GetEvidenceError,
      },
      options,
    );
  }

  /**
   * Get Evidence By Evidence Folder
   *
   * @remarks
   * Gets all evidence from a specified evidence folder in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link EvidenceApi.GetEvidenceByEvidenceFolderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidenceByEvidenceFolder(
    request: EvidenceApi.GetEvidenceByEvidenceFolderRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvidenceByEvidenceFolderResponse, EvidenceApi.GetEvidenceByEvidenceFolderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "controlSetId", value: request.controlSetId, schema: s.string() },
          { name: "evidenceFolderId", value: request.evidenceFolderId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvidenceByEvidenceFolderResponseSchema },
        errorFactory: EvidenceApi.GetEvidenceByEvidenceFolderError,
      },
      options,
    );
  }

  /**
   * Get Evidence Folders By Assessment Control
   *
   * @remarks
   * Gets a list of evidence folders that are associated with a specified control in an Audit
   * Manager assessment.
   *
   * @returns Success
   *
   * @throws {@link EvidenceApi.GetEvidenceFoldersByAssessmentControlError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidenceFoldersByAssessmentControl(
    request: EvidenceApi.GetEvidenceFoldersByAssessmentControlRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetEvidenceFoldersByAssessmentControlResponse,
    EvidenceApi.GetEvidenceFoldersByAssessmentControlError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "controlSetId", value: request.controlSetId, schema: s.string() },
          { name: "controlId", value: request.controlId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvidenceFoldersByAssessmentControlResponseSchema },
        errorFactory: EvidenceApi.GetEvidenceFoldersByAssessmentControlError,
      },
      options,
    );
  }
}

export namespace EvidenceApi {
  export type BatchImportEvidenceToAssessmentControlRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    /** The identifier for the control set. */
    controlSetId: string;
    /** The identifier for the control. */
    controlId: string;
    body?: AssessmentsControlSetsControlsControlIdEvidenceRequest;
  };

  export class BatchImportEvidenceToAssessmentControlApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchImportEvidenceToAssessmentControlApiError> = [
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

  export type GetEvidenceRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The unique identifier for the control set. */
    controlSetId: string;
    /** The unique identifier for the folder that the evidence is stored in. */
    evidenceFolderId: string;
    /** The unique identifier for the evidence. */
    evidenceId: string;
  };

  export class GetEvidenceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceError> = [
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

  export type GetEvidenceByEvidenceFolderRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    /** The identifier for the control set. */
    controlSetId: string;
    /** The unique identifier for the folder that the evidence is stored in. */
    evidenceFolderId: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class GetEvidenceByEvidenceFolderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceByEvidenceFolderError> = [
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

  export type GetEvidenceFoldersByAssessmentControlRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    /** The identifier for the control set. */
    controlSetId: string;
    /** The identifier for the control. */
    controlId: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class GetEvidenceFoldersByAssessmentControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceFoldersByAssessmentControlError> = [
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
