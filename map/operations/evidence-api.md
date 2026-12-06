<!-- Generated file — do not edit; regenerated with the SDK. -->

# EvidenceApi — operations

Accessor: `client.evidenceApi` · Source: `src/resources/evidence-api.ts` · 4 operations · Request and error types: namespace `EvidenceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchImportEvidenceToAssessmentControl

- **Signature**: `batchImportEvidenceToAssessmentControl(request: EvidenceApi.BatchImportEvidenceToAssessmentControlRequest, options?: RequestOptions): ApiPromise<BatchImportEvidenceToAssessmentControlResponse, EvidenceApi.BatchImportEvidenceToAssessmentControlApiError>`
- **Wire**: `POST /assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchImportEvidenceToAssessmentControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `EvidenceApi.BatchImportEvidenceToAssessmentControlApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvidenceApi.BatchImportEvidenceToAssessmentControlRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `controlId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsControlSetsControlsControlIdEvidenceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsControlSetsControlsControlIdEvidenceRequest` | `assessmentsControlSetsControlsControlIdEvidenceRequestSchema` | `src/models/assessments-control-sets-controls-control-id-evidence-request.ts` |
| `BatchImportEvidenceToAssessmentControlResponse` | `batchImportEvidenceToAssessmentControlResponseSchema` | `src/models/batch-import-evidence-to-assessment-control-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidence

- **Signature**: `getEvidence(request: EvidenceApi.GetEvidenceRequest, options?: RequestOptions): ApiPromise<GetEvidenceResponse, EvidenceApi.GetEvidenceError>`
- **Wire**: `GET /assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `EvidenceApi.GetEvidenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvidenceApi.GetEvidenceRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `evidenceFolderId` | `path` | `string` | yes |
| `evidenceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvidenceResponse` | `getEvidenceResponseSchema` | `src/models/get-evidence-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidenceByEvidenceFolder

- **Signature**: `getEvidenceByEvidenceFolder(request: EvidenceApi.GetEvidenceByEvidenceFolderRequest, options?: RequestOptions): ApiPromise<GetEvidenceByEvidenceFolderResponse, EvidenceApi.GetEvidenceByEvidenceFolderError>`
- **Wire**: `GET /assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceByEvidenceFolderResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `EvidenceApi.GetEvidenceByEvidenceFolderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvidenceApi.GetEvidenceByEvidenceFolderRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `controlSetId` | `path` | `string` | yes |
| `evidenceFolderId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvidenceByEvidenceFolderResponse` | `getEvidenceByEvidenceFolderResponseSchema` | `src/models/get-evidence-by-evidence-folder-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEvidenceFoldersByAssessmentControl

- **Signature**: `getEvidenceFoldersByAssessmentControl(request: EvidenceApi.GetEvidenceFoldersByAssessmentControlRequest, options?: RequestOptions): ApiPromise<GetEvidenceFoldersByAssessmentControlResponse, EvidenceApi.GetEvidenceFoldersByAssessmentControlError>`
- **Wire**: `GET /assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvidenceFoldersByAssessmentControlResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `EvidenceApi.GetEvidenceFoldersByAssessmentControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvidenceApi.GetEvidenceFoldersByAssessmentControlRequest` (5):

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

