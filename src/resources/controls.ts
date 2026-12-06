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
  assessmentsControlSetsControlsControlIdRequestSchema,
  type AssessmentsControlSetsControlsControlIdRequest,
} from "../models/assessments-control-sets-controls-control-id-request.js";
import { controlTypeSchema, type ControlType } from "../models/control-type.js";
import {
  controlsRequestUpdateControlSchema,
  type ControlsRequestUpdateControl,
} from "../models/controls-request-update-control.js";
import { controlsRequestSchema, type ControlsRequest } from "../models/controls-request.js";
import {
  createControlResponseSchema,
  type CreateControlResponse,
} from "../models/create-control-response.js";
import { getControlResponseSchema, type GetControlResponse } from "../models/get-control-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listControlsResponseSchema, type ListControlsResponse } from "../models/list-controls-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateAssessmentControlResponseSchema,
  type UpdateAssessmentControlResponse,
} from "../models/update-assessment-control-response.js";
import {
  updateControlResponseSchema,
  type UpdateControlResponse,
} from "../models/update-control-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Controls {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Control
   *
   * @remarks
   * Creates a new custom control in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Controls.CreateControlError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createControl(
    request: Controls.CreateControlRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateControlResponse, Controls.CreateControlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/controls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => controlsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createControlResponseSchema },
        errorFactory: Controls.CreateControlError,
      },
      options,
    );
  }

  /**
   * Delete Control
   *
   * @remarks
   * Deletes a custom control in Audit Manager. When you invoke this operation, the custom control
   * is deleted from any frameworks or assessments that it’s currently part of. As a result, Audit
   * Manager will stop collecting evidence for that custom control in all of your assessments. This
   * includes assessments that you previously created before you deleted the custom control.
   *
   * @returns Success
   *
   * @throws {@link Controls.DeleteControlError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteControl(
    request: Controls.DeleteControlRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Controls.DeleteControlError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/controls/{controlId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "controlId", value: request.controlId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Controls.DeleteControlError,
      },
      options,
    );
  }

  /**
   * Get Control
   *
   * @remarks
   * Gets information about a specified control.
   *
   * @returns Success
   *
   * @throws {@link Controls.GetControlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getControl(
    request: Controls.GetControlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetControlResponse, Controls.GetControlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/controls/{controlId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "controlId", value: request.controlId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getControlResponseSchema },
        errorFactory: Controls.GetControlError,
      },
      options,
    );
  }

  /**
   * List Controls
   *
   * @remarks
   * Returns a list of controls from Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Controls.ListControlsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listControls(
    request: Controls.ListControlsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListControlsResponse, Controls.ListControlsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/controls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "controlType", value: request.controlType, schema: controlTypeSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "controlCatalogId", value: request.controlCatalogId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listControlsResponseSchema },
        errorFactory: Controls.ListControlsError,
      },
      options,
    );
  }

  /**
   * Update Assessment Control
   *
   * @remarks
   * Updates a control within an assessment in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Controls.UpdateAssessmentControlError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssessmentControl(
    request: Controls.UpdateAssessmentControlRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssessmentControlResponse, Controls.UpdateAssessmentControlError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}",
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
          schema: s.optional(s.lazy(() => assessmentsControlSetsControlsControlIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssessmentControlResponseSchema },
        errorFactory: Controls.UpdateAssessmentControlError,
      },
      options,
    );
  }

  /**
   * Update Control
   *
   * @remarks
   * Updates a custom control in Audit Manager.
   *
   * @returns Success
   *
   * @throws {@link Controls.UpdateControlError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuditManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateControl(
    request: Controls.UpdateControlRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateControlResponse, Controls.UpdateControlError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/controls/{controlId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "controlId", value: request.controlId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => controlsRequestUpdateControlSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateControlResponseSchema },
        errorFactory: Controls.UpdateControlError,
      },
      options,
    );
  }
}

export namespace Controls {
  export type CreateControlRequest = {
    body?: ControlsRequest;
  };

  export class CreateControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateControlError> = [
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

  export type DeleteControlRequest = {
    /** The unique identifier for the control. */
    controlId: string;
  };

  export class DeleteControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteControlError> = [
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

  export type GetControlRequest = {
    /** The identifier for the control. */
    controlId: string;
  };

  export class GetControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetControlError> = [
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

  export type ListControlsRequest = {
    /** A filter that narrows the list of controls to a specific type. */
    controlType: ControlType;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** The maximum number of results on a page or for an API request call. */
    maxResults?: number;
    /**
     * A filter that narrows the list of controls to a specific resource from the Amazon Web
     * Services Control Catalog. To use this parameter, specify the ARN of the Control Catalog
     * resource. You can specify either a control domain, a control objective, or a common control.
     * For information about how to find the ARNs for these resources, see ListDomains ,
     * ListObjectives , and ListCommonControls . You can only filter by one Control Catalog resource
     * at a time. Specifying multiple resource ARNs isn’t currently supported. If you want to filter
     * by more than one ARN, we recommend that you run the ListControl
     */
    controlCatalogId?: string;
  };

  export class ListControlsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListControlsError> = [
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

  export type UpdateAssessmentControlRequest = {
    /** The unique identifier for the assessment. */
    assessmentId: string;
    /** The unique identifier for the control set. */
    controlSetId: string;
    /** The unique identifier for the control. */
    controlId: string;
    body?: AssessmentsControlSetsControlsControlIdRequest;
  };

  export class UpdateAssessmentControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssessmentControlError> = [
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

  export type UpdateControlRequest = {
    /** The identifier for the control. */
    controlId: string;
    body?: ControlsRequestUpdateControl;
  };

  export class UpdateControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateControlError> = [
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
