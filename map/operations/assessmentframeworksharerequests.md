<!-- Generated file — do not edit; regenerated with the SDK. -->

# Assessmentframeworksharerequests — operations

Accessor: `client.assessmentframeworksharerequests` · Source: `src/resources/assessmentframeworksharerequests.ts` · 3 operations · Request and error types: namespace `Assessmentframeworksharerequests`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAssessmentFrameworkShare

- **Signature**: `deleteAssessmentFrameworkShare(request: Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError>`
- **Wire**: `DELETE /assessmentFrameworkShareRequests/{requestId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `requestId` | `path` | `string` | yes |
| `requestType` | `query` | `RequestType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RequestType` | `requestTypeSchema` | `src/models/request-type.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssessmentFrameworkShareRequests

- **Signature**: `listAssessmentFrameworkShareRequests(request: Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsRequest, options?: RequestOptions): ApiPromise<ListAssessmentFrameworkShareRequestsResponse, Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError>`
- **Wire**: `GET /assessmentFrameworkShareRequests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssessmentFrameworkShareRequestsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `requestType` | `query` | `RequestType` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RequestType` | `requestTypeSchema` | `src/models/request-type.ts` |
| `ListAssessmentFrameworkShareRequestsResponse` | `listAssessmentFrameworkShareRequestsResponseSchema` | `src/models/list-assessment-framework-share-requests-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssessmentFrameworkShare

- **Signature**: `updateAssessmentFrameworkShare(request: Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareRequest, options?: RequestOptions): ApiPromise<UpdateAssessmentFrameworkShareResponse, Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError>`
- **Wire**: `PUT /assessmentFrameworkShareRequests/{requestId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssessmentFrameworkShareResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `requestId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentFrameworkShareRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentFrameworkShareRequestsRequest` | `assessmentFrameworkShareRequestsRequestSchema` | `src/models/assessment-framework-share-requests-request.ts` |
| `UpdateAssessmentFrameworkShareResponse` | `updateAssessmentFrameworkShareResponseSchema` | `src/models/update-assessment-framework-share-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

