<!-- Generated file — do not edit; regenerated with the SDK. -->

# Delegations — operations

Accessor: `client.delegations` · Source: `src/resources/delegations.ts` · 3 operations · Request and error types: namespace `Delegations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateDelegationByAssessment

- **Signature**: `batchCreateDelegationByAssessment(request: Delegations.BatchCreateDelegationByAssessmentRequest, options?: RequestOptions): ApiPromise<BatchCreateDelegationByAssessmentResponse, Delegations.BatchCreateDelegationByAssessmentApiError>`
- **Wire**: `POST /assessments/{assessmentId}/delegations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchCreateDelegationByAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Delegations.BatchCreateDelegationByAssessmentApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delegations.BatchCreateDelegationByAssessmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsDelegationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsDelegationsRequest` | `assessmentsDelegationsRequestSchema` | `src/models/assessments-delegations-request.ts` |
| `BatchCreateDelegationByAssessmentResponse` | `batchCreateDelegationByAssessmentResponseSchema` | `src/models/batch-create-delegation-by-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchDeleteDelegationByAssessment

- **Signature**: `batchDeleteDelegationByAssessment(request: Delegations.BatchDeleteDelegationByAssessmentRequest, options?: RequestOptions): ApiPromise<BatchDeleteDelegationByAssessmentResponse, Delegations.BatchDeleteDelegationByAssessmentApiError>`
- **Wire**: `PUT /assessments/{assessmentId}/delegations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteDelegationByAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Delegations.BatchDeleteDelegationByAssessmentApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delegations.BatchDeleteDelegationByAssessmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment` | `assessmentsDelegationsRequestBatchDeleteDelegationByAssessmentSchema` | `src/models/assessments-delegations-request-batch-delete-delegation-by-assessment.ts` |
| `BatchDeleteDelegationByAssessmentResponse` | `batchDeleteDelegationByAssessmentResponseSchema` | `src/models/batch-delete-delegation-by-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDelegations

- **Signature**: `getDelegations(request?: Delegations.GetDelegationsRequest, options?: RequestOptions): ApiPromise<GetDelegationsResponse, Delegations.GetDelegationsError>`
- **Wire**: `GET /delegations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDelegationsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Delegations.GetDelegationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delegations.GetDelegationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDelegationsResponse` | `getDelegationsResponseSchema` | `src/models/get-delegations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

