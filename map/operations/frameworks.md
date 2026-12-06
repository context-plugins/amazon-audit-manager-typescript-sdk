<!-- Generated file — do not edit; regenerated with the SDK. -->

# Frameworks — operations

Accessor: `client.frameworks` · Source: `src/resources/frameworks.ts` · 5 operations · Request and error types: namespace `Frameworks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssessmentFramework

- **Signature**: `createAssessmentFramework(request?: Frameworks.CreateAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise<CreateAssessmentFrameworkResponse, Frameworks.CreateAssessmentFrameworkError>`
- **Wire**: `POST /assessmentFrameworks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssessmentFrameworkResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Frameworks.CreateAssessmentFrameworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Frameworks.CreateAssessmentFrameworkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssessmentFrameworksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentFrameworksRequest` | `assessmentFrameworksRequestSchema` | `src/models/assessment-frameworks-request.ts` |
| `CreateAssessmentFrameworkResponse` | `createAssessmentFrameworkResponseSchema` | `src/models/create-assessment-framework-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAssessmentFramework

- **Signature**: `deleteAssessmentFramework(request: Frameworks.DeleteAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Frameworks.DeleteAssessmentFrameworkError>`
- **Wire**: `DELETE /assessmentFrameworks/{frameworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Frameworks.DeleteAssessmentFrameworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Frameworks.DeleteAssessmentFrameworkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `frameworkId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAssessmentFramework

- **Signature**: `getAssessmentFramework(request: Frameworks.GetAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise<GetAssessmentFrameworkResponse, Frameworks.GetAssessmentFrameworkError>`
- **Wire**: `GET /assessmentFrameworks/{frameworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssessmentFrameworkResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Frameworks.GetAssessmentFrameworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Frameworks.GetAssessmentFrameworkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `frameworkId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssessmentFrameworkResponse` | `getAssessmentFrameworkResponseSchema` | `src/models/get-assessment-framework-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssessmentFrameworks

- **Signature**: `listAssessmentFrameworks(request: Frameworks.ListAssessmentFrameworksRequest, options?: RequestOptions): ApiPromise<ListAssessmentFrameworksResponse, Frameworks.ListAssessmentFrameworksError>`
- **Wire**: `GET /assessmentFrameworks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssessmentFrameworksResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Frameworks.ListAssessmentFrameworksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Frameworks.ListAssessmentFrameworksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `frameworkType` | `query` | `FrameworkType` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FrameworkType` | `frameworkTypeSchema` | `src/models/framework-type.ts` |
| `ListAssessmentFrameworksResponse` | `listAssessmentFrameworksResponseSchema` | `src/models/list-assessment-frameworks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssessmentFramework

- **Signature**: `updateAssessmentFramework(request: Frameworks.UpdateAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise<UpdateAssessmentFrameworkResponse, Frameworks.UpdateAssessmentFrameworkError>`
- **Wire**: `PUT /assessmentFrameworks/{frameworkId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssessmentFrameworkResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Frameworks.UpdateAssessmentFrameworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Frameworks.UpdateAssessmentFrameworkRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `frameworkId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentFrameworksRequestUpdateAssessmentFramework` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentFrameworksRequestUpdateAssessmentFramework` | `assessmentFrameworksRequestUpdateAssessmentFrameworkSchema` | `src/models/assessment-frameworks-request-update-assessment-framework.ts` |
| `UpdateAssessmentFrameworkResponse` | `updateAssessmentFrameworkResponseSchema` | `src/models/update-assessment-framework-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

