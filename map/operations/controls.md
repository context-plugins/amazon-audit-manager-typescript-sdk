<!-- Generated file — do not edit; regenerated with the SDK. -->

# Controls — operations

Accessor: `client.controls` · Source: `src/resources/controls.ts` · 6 operations · Request and error types: namespace `Controls`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createControl

- **Signature**: `createControl(request?: Controls.CreateControlRequest, options?: RequestOptions): ApiPromise<CreateControlResponse, Controls.CreateControlError>`
- **Wire**: `POST /controls`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Controls.CreateControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.CreateControlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ControlsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ControlsRequest` | `controlsRequestSchema` | `src/models/controls-request.ts` |
| `CreateControlResponse` | `createControlResponseSchema` | `src/models/create-control-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteControl

- **Signature**: `deleteControl(request: Controls.DeleteControlRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Controls.DeleteControlError>`
- **Wire**: `DELETE /controls/{controlId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Controls.DeleteControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.DeleteControlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `controlId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getControl

- **Signature**: `getControl(request: Controls.GetControlRequest, options?: RequestOptions): ApiPromise<GetControlResponse, Controls.GetControlError>`
- **Wire**: `GET /controls/{controlId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Controls.GetControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.GetControlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `controlId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetControlResponse` | `getControlResponseSchema` | `src/models/get-control-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listControls

- **Signature**: `listControls(request: Controls.ListControlsRequest, options?: RequestOptions): ApiPromise<ListControlsResponse, Controls.ListControlsError>`
- **Wire**: `GET /controls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListControlsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Controls.ListControlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.ListControlsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `controlType` | `query` | `ControlType` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `controlCatalogId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ControlType` | `controlTypeSchema` | `src/models/control-type.ts` |
| `ListControlsResponse` | `listControlsResponseSchema` | `src/models/list-controls-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssessmentControl

- **Signature**: `updateAssessmentControl(request: Controls.UpdateAssessmentControlRequest, options?: RequestOptions): ApiPromise<UpdateAssessmentControlResponse, Controls.UpdateAssessmentControlError>`
- **Wire**: `PUT /assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssessmentControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Controls.UpdateAssessmentControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.UpdateAssessmentControlRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `controlId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsControlSetsControlsControlIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsControlSetsControlsControlIdRequest` | `assessmentsControlSetsControlsControlIdRequestSchema` | `src/models/assessments-control-sets-controls-control-id-request.ts` |
| `UpdateAssessmentControlResponse` | `updateAssessmentControlResponseSchema` | `src/models/update-assessment-control-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateControl

- **Signature**: `updateControl(request: Controls.UpdateControlRequest, options?: RequestOptions): ApiPromise<UpdateControlResponse, Controls.UpdateControlError>`
- **Wire**: `PUT /controls/{controlId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Controls.UpdateControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.UpdateControlRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `controlId` | `path` | `string` | yes |
| `body` | `body` | `ControlsRequestUpdateControl` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ControlsRequestUpdateControl` | `controlsRequestUpdateControlSchema` | `src/models/controls-request-update-control.ts` |
| `UpdateControlResponse` | `updateControlResponseSchema` | `src/models/update-control-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

