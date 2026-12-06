<!-- Generated file — do not edit; regenerated with the SDK. -->

# InsightsApi — operations

Accessor: `client.insightsApi` · Source: `src/resources/insights-api.ts` · 6 operations · Request and error types: namespace `InsightsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getInsights

- **Signature**: `getInsights(options?: RequestOptions): ApiPromise<GetInsightsResponse, InsightsApi.GetInsightsError>`
- **Wire**: `GET /insights`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInsightsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `InsightsApi.GetInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInsightsResponse` | `getInsightsResponseSchema` | `src/models/get-insights-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

### getInsightsByAssessment

- **Signature**: `getInsightsByAssessment(request: InsightsApi.GetInsightsByAssessmentRequest, options?: RequestOptions): ApiPromise<GetInsightsByAssessmentResponse, InsightsApi.GetInsightsByAssessmentError>`
- **Wire**: `GET /insights/assessments/{assessmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInsightsByAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `InsightsApi.GetInsightsByAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightsApi.GetInsightsByAssessmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInsightsByAssessmentResponse` | `getInsightsByAssessmentResponseSchema` | `src/models/get-insights-by-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssessmentControlInsightsByControlDomain

- **Signature**: `listAssessmentControlInsightsByControlDomain(request: InsightsApi.ListAssessmentControlInsightsByControlDomainRequest, options?: RequestOptions): ApiPromise<ListAssessmentControlInsightsByControlDomainResponse, InsightsApi.ListAssessmentControlInsightsByControlDomainError>`
- **Wire**: `GET /insights/controls-by-assessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssessmentControlInsightsByControlDomainResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `InsightsApi.ListAssessmentControlInsightsByControlDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightsApi.ListAssessmentControlInsightsByControlDomainRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `controlDomainId` | `query` | `string` | yes |
| `assessmentId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAssessmentControlInsightsByControlDomainResponse` | `listAssessmentControlInsightsByControlDomainResponseSchema` | `src/models/list-assessment-control-insights-by-control-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listControlDomainInsights

- **Signature**: `listControlDomainInsights(request?: InsightsApi.ListControlDomainInsightsRequest, options?: RequestOptions): ApiPromise<ListControlDomainInsightsResponse, InsightsApi.ListControlDomainInsightsError>`
- **Wire**: `GET /insights/control-domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListControlDomainInsightsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `InsightsApi.ListControlDomainInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightsApi.ListControlDomainInsightsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListControlDomainInsightsResponse` | `listControlDomainInsightsResponseSchema` | `src/models/list-control-domain-insights-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listControlDomainInsightsByAssessment

- **Signature**: `listControlDomainInsightsByAssessment(request: InsightsApi.ListControlDomainInsightsByAssessmentRequest, options?: RequestOptions): ApiPromise<ListControlDomainInsightsByAssessmentResponse, InsightsApi.ListControlDomainInsightsByAssessmentError>`
- **Wire**: `GET /insights/control-domains-by-assessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListControlDomainInsightsByAssessmentResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `InsightsApi.ListControlDomainInsightsByAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightsApi.ListControlDomainInsightsByAssessmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListControlDomainInsightsByAssessmentResponse` | `listControlDomainInsightsByAssessmentResponseSchema` | `src/models/list-control-domain-insights-by-assessment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listControlInsightsByControlDomain

- **Signature**: `listControlInsightsByControlDomain(request: InsightsApi.ListControlInsightsByControlDomainRequest, options?: RequestOptions): ApiPromise<ListControlInsightsByControlDomainResponse, InsightsApi.ListControlInsightsByControlDomainError>`
- **Wire**: `GET /insights/controls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListControlInsightsByControlDomainResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `InsightsApi.ListControlInsightsByControlDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightsApi.ListControlInsightsByControlDomainRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `controlDomainId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListControlInsightsByControlDomainResponse` | `listControlInsightsByControlDomainResponseSchema` | `src/models/list-control-insights-by-control-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

