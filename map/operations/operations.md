<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 16 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAssessmentReportEvidenceFolder

- **Signature**: `associateAssessmentReportEvidenceFolder(request: Operations.AssociateAssessmentReportEvidenceFolderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateAssessmentReportEvidenceFolderError>`
- **Wire**: `PUT /assessments/{assessmentId}/associateToAssessmentReport`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.AssociateAssessmentReportEvidenceFolderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateAssessmentReportEvidenceFolderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsAssociateToAssessmentReportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsAssociateToAssessmentReportRequest` | `assessmentsAssociateToAssessmentReportRequestSchema` | `src/models/assessments-associate-to-assessment-report-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchAssociateAssessmentReportEvidence

- **Signature**: `batchAssociateAssessmentReportEvidence(request: Operations.BatchAssociateAssessmentReportEvidenceRequest, options?: RequestOptions): ApiPromise<BatchAssociateAssessmentReportEvidenceResponse, Operations.BatchAssociateAssessmentReportEvidenceError>`
- **Wire**: `PUT /assessments/{assessmentId}/batchAssociateToAssessmentReport`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateAssessmentReportEvidenceResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.BatchAssociateAssessmentReportEvidenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchAssociateAssessmentReportEvidenceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsBatchAssociateToAssessmentReportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsBatchAssociateToAssessmentReportRequest` | `assessmentsBatchAssociateToAssessmentReportRequestSchema` | `src/models/assessments-batch-associate-to-assessment-report-request.ts` |
| `BatchAssociateAssessmentReportEvidenceResponse` | `batchAssociateAssessmentReportEvidenceResponseSchema` | `src/models/batch-associate-assessment-report-evidence-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchDisassociateAssessmentReportEvidence

- **Signature**: `batchDisassociateAssessmentReportEvidence(request: Operations.BatchDisassociateAssessmentReportEvidenceRequest, options?: RequestOptions): ApiPromise<BatchDisassociateAssessmentReportEvidenceResponse, Operations.BatchDisassociateAssessmentReportEvidenceError>`
- **Wire**: `PUT /assessments/{assessmentId}/batchDisassociateFromAssessmentReport`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateAssessmentReportEvidenceResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.BatchDisassociateAssessmentReportEvidenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDisassociateAssessmentReportEvidenceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsBatchDisassociateFromAssessmentReportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsBatchDisassociateFromAssessmentReportRequest` | `assessmentsBatchDisassociateFromAssessmentReportRequestSchema` | `src/models/assessments-batch-disassociate-from-assessment-report-request.ts` |
| `BatchDisassociateAssessmentReportEvidenceResponse` | `batchDisassociateAssessmentReportEvidenceResponseSchema` | `src/models/batch-disassociate-assessment-report-evidence-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateAssessmentReportEvidenceFolder

- **Signature**: `disassociateAssessmentReportEvidenceFolder(request: Operations.DisassociateAssessmentReportEvidenceFolderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateAssessmentReportEvidenceFolderError>`
- **Wire**: `PUT /assessments/{assessmentId}/disassociateFromAssessmentReport`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.DisassociateAssessmentReportEvidenceFolderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateAssessmentReportEvidenceFolderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsDisassociateFromAssessmentReportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsDisassociateFromAssessmentReportRequest` | `assessmentsDisassociateFromAssessmentReportRequestSchema` | `src/models/assessments-disassociate-from-assessment-report-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAssessmentReportUrl

- **Signature**: `getAssessmentReportUrl(request: Operations.GetAssessmentReportUrlRequest, options?: RequestOptions): ApiPromise<GetAssessmentReportUrlResponse, Operations.GetAssessmentReportUrlError>`
- **Wire**: `GET /assessments/{assessmentId}/reports/{assessmentReportId}/url`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssessmentReportUrlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetAssessmentReportUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAssessmentReportUrlRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentReportId` | `path` | `string` | yes |
| `assessmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssessmentReportUrlResponse` | `getAssessmentReportUrlResponseSchema` | `src/models/get-assessment-report-url-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getChangeLogs

- **Signature**: `getChangeLogs(request: Operations.GetChangeLogsRequest, options?: RequestOptions): ApiPromise<GetChangeLogsResponse, Operations.GetChangeLogsError>`
- **Wire**: `GET /assessments/{assessmentId}/changelogs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetChangeLogsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetChangeLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetChangeLogsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `query` | `string` | no |
| `controlId` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetChangeLogsResponse` | `getChangeLogsResponseSchema` | `src/models/get-change-logs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidenceFileUploadUrl

- **Signature**: `getEvidenceFileUploadUrl(request: Operations.GetEvidenceFileUploadUrlRequest, options?: RequestOptions): ApiPromise<GetEvidenceFileUploadUrlResponse, Operations.GetEvidenceFileUploadUrlError>`
- **Wire**: `GET /evidenceFileUploadUrl`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceFileUploadUrlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetEvidenceFileUploadUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEvidenceFileUploadUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `fileName` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvidenceFileUploadUrlResponse` | `getEvidenceFileUploadUrlResponseSchema` | `src/models/get-evidence-file-upload-url-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidenceFolder

- **Signature**: `getEvidenceFolder(request: Operations.GetEvidenceFolderRequest, options?: RequestOptions): ApiPromise<GetEvidenceFolderResponse, Operations.GetEvidenceFolderError>`
- **Wire**: `GET /assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceFolderResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetEvidenceFolderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEvidenceFolderRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `evidenceFolderId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvidenceFolderResponse` | `getEvidenceFolderResponseSchema` | `src/models/get-evidence-folder-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidenceFoldersByAssessment

- **Signature**: `getEvidenceFoldersByAssessment(request: Operations.GetEvidenceFoldersByAssessmentRequest, options?: RequestOptions): ApiPromise<GetEvidenceFoldersByAssessmentResponse, Operations.GetEvidenceFoldersByAssessmentError>`
- **Wire**: `GET /assessments/{assessmentId}/evidenceFolders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceFoldersByAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetEvidenceFoldersByAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEvidenceFoldersByAssessmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvidenceFoldersByAssessmentResponse` | `getEvidenceFoldersByAssessmentResponseSchema` | `src/models/get-evidence-folders-by-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidenceFoldersByAssessmentControl2

- **Signature**: `getEvidenceFoldersByAssessmentControl2(request: Operations.GetEvidenceFoldersByAssessmentControl2Request, options?: RequestOptions): ApiPromise<GetEvidenceFoldersByAssessmentControlResponse, Operations.GetEvidenceFoldersByAssessmentControl2Error>`
- **Wire**: `GET /assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceFoldersByAssessmentControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetEvidenceFoldersByAssessmentControl2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEvidenceFoldersByAssessmentControl2Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `controlId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvidenceFoldersByAssessmentControlResponse` | `getEvidenceFoldersByAssessmentControlResponseSchema` | `src/models/get-evidence-folders-by-assessment-control-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getServicesInScope

- **Signature**: `getServicesInScope(options?: RequestOptions): ApiPromise<GetServicesInScopeResponse, Operations.GetServicesInScopeError>`
- **Wire**: `GET /services`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetServicesInScopeResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.GetServicesInScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetServicesInScopeResponse` | `getServicesInScopeResponseSchema` | `src/models/get-services-in-scope-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listKeywordsForDataSource

- **Signature**: `listKeywordsForDataSource(request: Operations.ListKeywordsForDataSourceRequest, options?: RequestOptions): ApiPromise<ListKeywordsForDataSourceResponse, Operations.ListKeywordsForDataSourceError>`
- **Wire**: `GET /dataSourceKeywords`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListKeywordsForDataSourceResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.ListKeywordsForDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListKeywordsForDataSourceRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `source` | `query` | `Source` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Source` | `sourceSchema` | `src/models/source.ts` |
| `ListKeywordsForDataSourceResponse` | `listKeywordsForDataSourceResponseSchema` | `src/models/list-keywords-for-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listNotifications

- **Signature**: `listNotifications(request?: Operations.ListNotificationsRequest, options?: RequestOptions): ApiPromise<ListNotificationsResponse, Operations.ListNotificationsError>`
- **Wire**: `GET /notifications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNotificationsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.ListNotificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListNotificationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListNotificationsResponse` | `listNotificationsResponseSchema` | `src/models/list-notifications-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startAssessmentFrameworkShare

- **Signature**: `startAssessmentFrameworkShare(request: Operations.StartAssessmentFrameworkShareRequest, options?: RequestOptions): ApiPromise<StartAssessmentFrameworkShareResponse, Operations.StartAssessmentFrameworkShareError>`
- **Wire**: `POST /assessmentFrameworks/{frameworkId}/shareRequests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAssessmentFrameworkShareResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.StartAssessmentFrameworkShareError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartAssessmentFrameworkShareRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `frameworkId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentFrameworksShareRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentFrameworksShareRequestsRequest` | `assessmentFrameworksShareRequestsRequestSchema` | `src/models/assessment-frameworks-share-requests-request.ts` |
| `StartAssessmentFrameworkShareResponse` | `startAssessmentFrameworkShareResponseSchema` | `src/models/start-assessment-framework-share-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssessmentControlSetStatus

- **Signature**: `updateAssessmentControlSetStatus(request: Operations.UpdateAssessmentControlSetStatusRequest, options?: RequestOptions): ApiPromise<UpdateAssessmentControlSetStatusResponse, Operations.UpdateAssessmentControlSetStatusError>`
- **Wire**: `PUT /assessments/{assessmentId}/controlSets/{controlSetId}/status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssessmentControlSetStatusResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.UpdateAssessmentControlSetStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAssessmentControlSetStatusRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsControlSetsStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsControlSetsStatusRequest` | `assessmentsControlSetsStatusRequestSchema` | `src/models/assessments-control-sets-status-request.ts` |
| `UpdateAssessmentControlSetStatusResponse` | `updateAssessmentControlSetStatusResponseSchema` | `src/models/update-assessment-control-set-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### validateAssessmentReportIntegrity

- **Signature**: `validateAssessmentReportIntegrity(request?: Operations.ValidateAssessmentReportIntegrityRequest, options?: RequestOptions): ApiPromise<ValidateAssessmentReportIntegrityResponse, Operations.ValidateAssessmentReportIntegrityError>`
- **Wire**: `POST /assessmentReports/integrity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidateAssessmentReportIntegrityResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Operations.ValidateAssessmentReportIntegrityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ValidateAssessmentReportIntegrityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssessmentReportsIntegrityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentReportsIntegrityRequest` | `assessmentReportsIntegrityRequestSchema` | `src/models/assessment-reports-integrity-request.ts` |
| `ValidateAssessmentReportIntegrityResponse` | `validateAssessmentReportIntegrityResponseSchema` | `src/models/validate-assessment-report-integrity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

