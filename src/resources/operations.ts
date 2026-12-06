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
  assessmentFrameworksShareRequestsRequestSchema,
  type AssessmentFrameworksShareRequestsRequest,
} from "../models/assessment-frameworks-share-requests-request.js";
import {
  assessmentReportsIntegrityRequestSchema,
  type AssessmentReportsIntegrityRequest,
} from "../models/assessment-reports-integrity-request.js";
import {
  assessmentsAssociateToAssessmentReportRequestSchema,
  type AssessmentsAssociateToAssessmentReportRequest,
} from "../models/assessments-associate-to-assessment-report-request.js";
import {
  assessmentsBatchAssociateToAssessmentReportRequestSchema,
  type AssessmentsBatchAssociateToAssessmentReportRequest,
} from "../models/assessments-batch-associate-to-assessment-report-request.js";
import {
  assessmentsBatchDisassociateFromAssessmentReportRequestSchema,
  type AssessmentsBatchDisassociateFromAssessmentReportRequest,
} from "../models/assessments-batch-disassociate-from-assessment-report-request.js";
import {
  assessmentsControlSetsStatusRequestSchema,
  type AssessmentsControlSetsStatusRequest,
} from "../models/assessments-control-sets-status-request.js";
import {
  assessmentsDisassociateFromAssessmentReportRequestSchema,
  type AssessmentsDisassociateFromAssessmentReportRequest,
} from "../models/assessments-disassociate-from-assessment-report-request.js";
import {
  batchAssociateAssessmentReportEvidenceResponseSchema,
  type BatchAssociateAssessmentReportEvidenceResponse,
} from "../models/batch-associate-assessment-report-evidence-response.js";
import {
  batchDisassociateAssessmentReportEvidenceResponseSchema,
  type BatchDisassociateAssessmentReportEvidenceResponse,
} from "../models/batch-disassociate-assessment-report-evidence-response.js";
import {
  getAssessmentReportUrlResponseSchema,
  type GetAssessmentReportUrlResponse,
} from "../models/get-assessment-report-url-response.js";
import {
  getChangeLogsResponseSchema,
  type GetChangeLogsResponse,
} from "../models/get-change-logs-response.js";
import {
  getEvidenceFileUploadUrlResponseSchema,
  type GetEvidenceFileUploadUrlResponse,
} from "../models/get-evidence-file-upload-url-response.js";
import {
  getEvidenceFolderResponseSchema,
  type GetEvidenceFolderResponse,
} from "../models/get-evidence-folder-response.js";
import {
  getEvidenceFoldersByAssessmentControlResponseSchema,
  type GetEvidenceFoldersByAssessmentControlResponse,
} from "../models/get-evidence-folders-by-assessment-control-response.js";
import {
  getEvidenceFoldersByAssessmentResponseSchema,
  type GetEvidenceFoldersByAssessmentResponse,
} from "../models/get-evidence-folders-by-assessment-response.js";
import {
  getServicesInScopeResponseSchema,
  type GetServicesInScopeResponse,
} from "../models/get-services-in-scope-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listKeywordsForDataSourceResponseSchema,
  type ListKeywordsForDataSourceResponse,
} from "../models/list-keywords-for-data-source-response.js";
import {
  listNotificationsResponseSchema,
  type ListNotificationsResponse,
} from "../models/list-notifications-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sourceSchema, type Source } from "../models/source.js";
import {
  startAssessmentFrameworkShareResponseSchema,
  type StartAssessmentFrameworkShareResponse,
} from "../models/start-assessment-framework-share-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAssessmentControlSetStatusResponseSchema,
  type UpdateAssessmentControlSetStatusResponse,
} from "../models/update-assessment-control-set-status-response.js";
import {
  validateAssessmentReportIntegrityResponseSchema,
  type ValidateAssessmentReportIntegrityResponse,
} from "../models/validate-assessment-report-integrity-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Assessment Report Evidence Folder
   *
   * @remarks
   * Associates an evidence folder to an assessment report in an Audit Manager assessment.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateAssessmentReportEvidenceFolderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateAssessmentReportEvidenceFolder(
    request: Operations.AssociateAssessmentReportEvidenceFolderRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateAssessmentReportEvidenceFolderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/associateToAssessmentReport"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsAssociateToAssessmentReportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateAssessmentReportEvidenceFolderError,
      },
      options,
    );
  }

  /**
   * Batch Associate Assessment Report Evidence
   *
   * @remarks
   * Associates a list of evidence to an assessment report in an Audit Manager assessment.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchAssociateAssessmentReportEvidenceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateAssessmentReportEvidence(
    request: Operations.BatchAssociateAssessmentReportEvidenceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchAssociateAssessmentReportEvidenceResponse,
    Operations.BatchAssociateAssessmentReportEvidenceError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/batchAssociateToAssessmentReport"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsBatchAssociateToAssessmentReportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateAssessmentReportEvidenceResponseSchema },
        errorFactory: Operations.BatchAssociateAssessmentReportEvidenceError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Assessment Report Evidence
   *
   * @remarks
   * Disassociates a list of evidence from an assessment report in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDisassociateAssessmentReportEvidenceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateAssessmentReportEvidence(
    request: Operations.BatchDisassociateAssessmentReportEvidenceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchDisassociateAssessmentReportEvidenceResponse,
    Operations.BatchDisassociateAssessmentReportEvidenceError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/batchDisassociateFromAssessmentReport",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsBatchDisassociateFromAssessmentReportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateAssessmentReportEvidenceResponseSchema },
        errorFactory: Operations.BatchDisassociateAssessmentReportEvidenceError,
      },
      options,
    );
  }

  /**
   * Disassociate Assessment Report Evidence Folder
   *
   * @remarks
   * Disassociates an evidence folder from the specified assessment report in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateAssessmentReportEvidenceFolderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateAssessmentReportEvidenceFolder(
    request: Operations.DisassociateAssessmentReportEvidenceFolderRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateAssessmentReportEvidenceFolderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/disassociateFromAssessmentReport"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsDisassociateFromAssessmentReportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateAssessmentReportEvidenceFolderError,
      },
      options,
    );
  }

  /**
   * Get Assessment Report Url
   *
   * @remarks
   * Gets the URL of an assessment report in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAssessmentReportUrlError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssessmentReportUrl(
    request: Operations.GetAssessmentReportUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssessmentReportUrlResponse, Operations.GetAssessmentReportUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/reports/{assessmentReportId}/url"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentReportId", value: request.assessmentReportId, schema: s.string() },
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssessmentReportUrlResponseSchema },
        errorFactory: Operations.GetAssessmentReportUrlError,
      },
      options,
    );
  }

  /**
   * Get Change Logs
   *
   * @remarks
   * Gets a list of changelogs from Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetChangeLogsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getChangeLogs(
    request: Operations.GetChangeLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetChangeLogsResponse, Operations.GetChangeLogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/changelogs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [
          { name: "controlSetId", value: request.controlSetId, schema: s.optional(s.string()) },
          { name: "controlId", value: request.controlId, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getChangeLogsResponseSchema },
        errorFactory: Operations.GetChangeLogsError,
      },
      options,
    );
  }

  /**
   * Get Evidence File Upload Url
   *
   * @remarks
   * Creates a presigned Amazon S3 URL that can be used to upload a file as manual evidence. For
   * instructions on how to use this operation, see Upload a file from your browser in the Audit
   * Manager User Guide. The following restrictions apply to this operation: Maximum size of an
   * individual evidence file: 100 MB Number of daily manual evidence uploads per control: 100
   * Supported file formats: See Supported file types for manual evidence in the Audit Manager User
   * Guide For more information about Audit Manager service restrictions, see Quotas and
   * restrictions for Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEvidenceFileUploadUrlError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidenceFileUploadUrl(
    request: Operations.GetEvidenceFileUploadUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvidenceFileUploadUrlResponse, Operations.GetEvidenceFileUploadUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/evidenceFileUploadUrl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "fileName", value: request.fileName, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvidenceFileUploadUrlResponseSchema },
        errorFactory: Operations.GetEvidenceFileUploadUrlError,
      },
      options,
    );
  }

  /**
   * Get Evidence Folder
   *
   * @remarks
   * Gets an evidence folder from a specified assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEvidenceFolderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidenceFolder(
    request: Operations.GetEvidenceFolderRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvidenceFolderResponse, Operations.GetEvidenceFolderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "controlSetId", value: request.controlSetId, schema: s.string() },
          { name: "evidenceFolderId", value: request.evidenceFolderId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvidenceFolderResponseSchema },
        errorFactory: Operations.GetEvidenceFolderError,
      },
      options,
    );
  }

  /**
   * Get Evidence Folders By Assessment
   *
   * @remarks
   * Gets the evidence folders from a specified assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEvidenceFoldersByAssessmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidenceFoldersByAssessment(
    request: Operations.GetEvidenceFoldersByAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvidenceFoldersByAssessmentResponse, Operations.GetEvidenceFoldersByAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/evidenceFolders"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assessmentId", value: request.assessmentId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvidenceFoldersByAssessmentResponseSchema },
        errorFactory: Operations.GetEvidenceFoldersByAssessmentError,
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
   * @throws {@link Operations.GetEvidenceFoldersByAssessmentControl2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEvidenceFoldersByAssessmentControl2(
    request: Operations.GetEvidenceFoldersByAssessmentControl2Request,
    options?: RequestOptions,
  ): ApiPromise<
    GetEvidenceFoldersByAssessmentControlResponse,
    Operations.GetEvidenceFoldersByAssessmentControl2Error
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
        errorFactory: Operations.GetEvidenceFoldersByAssessmentControl2Error,
      },
      options,
    );
  }

  /**
   * Get Services In Scope
   *
   * @remarks
   * Gets a list of the Amazon Web Services services from which Audit Manager can collect evidence.
   * Audit Manager defines which Amazon Web Services services are in scope for an assessment. Audit
   * Manager infers this scope by examining the assessment’s controls and their data sources, and
   * then mapping this information to one or more of the corresponding Amazon Web Services services
   * that are in this list. For information about why it's no longer possible to specify services in
   * scope manually, see I can't edit the services in scope for my assessment in the Troubleshooting
   * section of the Audit Manager user guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetServicesInScopeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getServicesInScope(
    options?: RequestOptions,
  ): ApiPromise<GetServicesInScopeResponse, Operations.GetServicesInScopeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/services"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getServicesInScopeResponseSchema },
        errorFactory: Operations.GetServicesInScopeError,
      },
      options,
    );
  }

  /**
   * List Keywords For Data Source
   *
   * @remarks
   * Returns a list of keywords that are pre-mapped to the specified control data source.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListKeywordsForDataSourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listKeywordsForDataSource(
    request: Operations.ListKeywordsForDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListKeywordsForDataSourceResponse, Operations.ListKeywordsForDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dataSourceKeywords"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "source", value: request.source, schema: sourceSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listKeywordsForDataSourceResponseSchema },
        errorFactory: Operations.ListKeywordsForDataSourceError,
      },
      options,
    );
  }

  /**
   * List Notifications
   *
   * @remarks
   * Returns a list of all Audit Manager notifications.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListNotificationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listNotifications(
    request: Operations.ListNotificationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListNotificationsResponse, Operations.ListNotificationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/notifications"),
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
        success: { kind: "json", schema: listNotificationsResponseSchema },
        errorFactory: Operations.ListNotificationsError,
      },
      options,
    );
  }

  /**
   * Start Assessment Framework Share
   *
   * @remarks
   * Creates a share request for a custom framework in Audit Manager. The share request specifies a
   * recipient and notifies them that a custom framework is available. Recipients have 120 days to
   * accept or decline the request. If no action is taken, the share request expires. When you
   * create a share request, Audit Manager stores a snapshot of your custom framework in the US East
   * (N. Virginia) Amazon Web Services Region. Audit Manager also stores a backup of the same
   * snapshot in the US West (Oregon) Amazon Web Services Region. Audit Manager deletes the snapshot
   * and the backup snapshot when one of the following events occurs: The sender revokes the share
   * request. The recipient declines the share request. The recipient encounters an error and
   * doesn't successfully accept the share request. The share request expires before the recipient
   * responds to the request. When a sender resends a share request, the snapshot is replaced with
   * an updated version that corresponds with the latest version of the custom framework. When a
   * recipient accepts a share request, the snapshot is replicated into their Amazon Web Services
   * account under the Amazon Web Services Region that was specified in the share request
   *
   * @returns Success
   *
   * @throws {@link Operations.StartAssessmentFrameworkShareError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAssessmentFrameworkShare(
    request: Operations.StartAssessmentFrameworkShareRequest,
    options?: RequestOptions,
  ): ApiPromise<StartAssessmentFrameworkShareResponse, Operations.StartAssessmentFrameworkShareError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assessmentFrameworks/{frameworkId}/shareRequests"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "frameworkId", value: request.frameworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentFrameworksShareRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAssessmentFrameworkShareResponseSchema },
        errorFactory: Operations.StartAssessmentFrameworkShareError,
      },
      options,
    );
  }

  /**
   * Update Assessment Control Set Status
   *
   * @remarks
   * Updates the status of a control set in an Audit Manager assessment.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAssessmentControlSetStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssessmentControlSetStatus(
    request: Operations.UpdateAssessmentControlSetStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssessmentControlSetStatusResponse, Operations.UpdateAssessmentControlSetStatusError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assessments/{assessmentId}/controlSets/{controlSetId}/status"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assessmentId", value: request.assessmentId, schema: s.string() },
          { name: "controlSetId", value: request.controlSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentsControlSetsStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssessmentControlSetStatusResponseSchema },
        errorFactory: Operations.UpdateAssessmentControlSetStatusError,
      },
      options,
    );
  }

  /**
   * Validate Assessment Report Integrity
   *
   * @remarks
   * Validates the integrity of an assessment report in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.ValidateAssessmentReportIntegrityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  validateAssessmentReportIntegrity(
    request: Operations.ValidateAssessmentReportIntegrityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ValidateAssessmentReportIntegrityResponse,
    Operations.ValidateAssessmentReportIntegrityError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assessmentReports/integrity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assessmentReportsIntegrityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: validateAssessmentReportIntegrityResponseSchema },
        errorFactory: Operations.ValidateAssessmentReportIntegrityError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateAssessmentReportEvidenceFolderRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsAssociateToAssessmentReportRequest;
  };

  export class AssociateAssessmentReportEvidenceFolderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAssessmentReportEvidenceFolderError> = [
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

  export type BatchAssociateAssessmentReportEvidenceRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsBatchAssociateToAssessmentReportRequest;
  };

  export class BatchAssociateAssessmentReportEvidenceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateAssessmentReportEvidenceError> = [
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

  export type BatchDisassociateAssessmentReportEvidenceRequest = {
    /** The identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsBatchDisassociateFromAssessmentReportRequest;
  };

  export class BatchDisassociateAssessmentReportEvidenceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateAssessmentReportEvidenceError> = [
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

  export type DisassociateAssessmentReportEvidenceFolderRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    body?: AssessmentsDisassociateFromAssessmentReportRequest;
  };

  export class DisassociateAssessmentReportEvidenceFolderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAssessmentReportEvidenceFolderError> = [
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

  export type GetAssessmentReportUrlRequest = {
    /** The unique identifier for the assessment report. */
    assessmentReportId: string;
    /** The unique identifier for the assessment. */
    assessmentId: string;
  };

  export class GetAssessmentReportUrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssessmentReportUrlError> = [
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

  export type GetChangeLogsRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The unique identifier for the control set. */
    controlSetId?: string;
    /** The unique identifier for the control. */
    controlId?: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class GetChangeLogsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetChangeLogsError> = [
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

  export type GetEvidenceFileUploadUrlRequest = {
    /**
     * The file that you want to upload. For a list of supported file formats, see Supported file
     * types for manual evidence in the Audit Manager User Guide.
     */
    fileName: string;
  };

  export class GetEvidenceFileUploadUrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceFileUploadUrlError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetEvidenceFolderRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The unique identifier for the control set. */
    controlSetId: string;
    /** The unique identifier for the folder that the evidence is stored in. */
    evidenceFolderId: string;
  };

  export class GetEvidenceFolderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceFolderError> = [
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

  export type GetEvidenceFoldersByAssessmentRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class GetEvidenceFoldersByAssessmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceFoldersByAssessmentError> = [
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

  export type GetEvidenceFoldersByAssessmentControl2Request = {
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

  export class GetEvidenceFoldersByAssessmentControl2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvidenceFoldersByAssessmentControl2Error> = [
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

  export class GetServicesInScopeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServicesInScopeError> = [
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

  export type ListKeywordsForDataSourceRequest = {
    /** The control mapping data source that the keywords apply to. */
    source: Source;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListKeywordsForDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKeywordsForDataSourceError> = [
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

  export type ListNotificationsRequest = {
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** Represents the maximum number of results on a page or for an API request call. */
    maxResults?: number;
  };

  export class ListNotificationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNotificationsError> = [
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

  export type StartAssessmentFrameworkShareRequest = {
    /** The unique identifier for the custom framework to be shared. */
    frameworkId: string;
    body?: AssessmentFrameworksShareRequestsRequest;
  };

  export class StartAssessmentFrameworkShareError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAssessmentFrameworkShareError> = [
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

  export type UpdateAssessmentControlSetStatusRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The unique identifier for the control set. */
    controlSetId: string;
    body?: AssessmentsControlSetsStatusRequest;
  };

  export class UpdateAssessmentControlSetStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssessmentControlSetStatusError> = [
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

  export type ValidateAssessmentReportIntegrityRequest = {
    body?: AssessmentReportsIntegrityRequest;
  };

  export class ValidateAssessmentReportIntegrityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateAssessmentReportIntegrityError> = [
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
