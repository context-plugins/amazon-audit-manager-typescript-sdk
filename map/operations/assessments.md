<!-- Generated file — do not edit; regenerated with the SDK. -->

# Assessments — operations

Accessor: `client.assessments` · Source: `src/resources/assessments.ts` · 6 operations · Request and error types: namespace `Assessments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssessment

- **Signature**: `createAssessment(request?: Assessments.CreateAssessmentRequest, options?: RequestOptions): ApiPromise<CreateAssessmentResponse, Assessments.CreateAssessmentError>`
- **Wire**: `POST /assessments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessments.CreateAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessments.CreateAssessmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssessmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsRequest` | `assessmentsRequestSchema` | `src/models/assessments-request.ts` |
| `CreateAssessmentResponse` | `createAssessmentResponseSchema` | `src/models/create-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAssessment

- **Signature**: `deleteAssessment(request: Assessments.DeleteAssessmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Assessments.DeleteAssessmentError>`
- **Wire**: `DELETE /assessments/{assessmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessments.DeleteAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessments.DeleteAssessmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAssessment

- **Signature**: `getAssessment(request: Assessments.GetAssessmentRequest, options?: RequestOptions): ApiPromise<GetAssessmentResponse, Assessments.GetAssessmentError>`
- **Wire**: `GET /assessments/{assessmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessments.GetAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessments.GetAssessmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssessmentResponse` | `getAssessmentResponseSchema` | `src/models/get-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssessments

- **Signature**: `listAssessments(request?: Assessments.ListAssessmentsRequest, options?: RequestOptions): ApiPromise<ListAssessmentsResponse, Assessments.ListAssessmentsError>`
- **Wire**: `GET /assessments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssessmentsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessments.ListAssessmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessments.ListAssessmentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `status` | `query` | `StatusListAssessments` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListAssessments` | `statusListAssessmentsSchema` | `src/models/status-list-assessments.ts` |
| `ListAssessmentsResponse` | `listAssessmentsResponseSchema` | `src/models/list-assessments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssessment

- **Signature**: `updateAssessment(request: Assessments.UpdateAssessmentRequest, options?: RequestOptions): ApiPromise<UpdateAssessmentResponse, Assessments.UpdateAssessmentError>`
- **Wire**: `PUT /assessments/{assessmentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessments.UpdateAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessments.UpdateAssessmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsRequestUpdateAssessment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsRequestUpdateAssessment` | `assessmentsRequestUpdateAssessmentSchema` | `src/models/assessments-request-update-assessment.ts` |
| `UpdateAssessmentResponse` | `updateAssessmentResponseSchema` | `src/models/update-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssessmentStatus

- **Signature**: `updateAssessmentStatus(request: Assessments.UpdateAssessmentStatusRequest, options?: RequestOptions): ApiPromise<UpdateAssessmentStatusResponse, Assessments.UpdateAssessmentStatusError>`
- **Wire**: `PUT /assessments/{assessmentId}/status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssessmentStatusResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessments.UpdateAssessmentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessments.UpdateAssessmentStatusRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsStatusRequest` | `assessmentsStatusRequestSchema` | `src/models/assessments-status-request.ts` |
| `UpdateAssessmentStatusResponse` | `updateAssessmentStatusResponseSchema` | `src/models/update-assessment-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

