<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reports — operations

Accessor: `client.reports` · Source: `src/resources/reports.ts` · 3 operations · Request and error types: namespace `Reports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssessmentReport

- **Signature**: `createAssessmentReport(request: Reports.CreateAssessmentReportRequest, options?: RequestOptions): ApiPromise<CreateAssessmentReportResponse, Reports.CreateAssessmentReportError>`
- **Wire**: `POST /assessments/{assessmentId}/reports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssessmentReportResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Reports.CreateAssessmentReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.CreateAssessmentReportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `body` | `body` | `AssessmentsReportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssessmentsReportsRequest` | `assessmentsReportsRequestSchema` | `src/models/assessments-reports-request.ts` |
| `CreateAssessmentReportResponse` | `createAssessmentReportResponseSchema` | `src/models/create-assessment-report-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAssessmentReport

- **Signature**: `deleteAssessmentReport(request: Reports.DeleteAssessmentReportRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Reports.DeleteAssessmentReportError>`
- **Wire**: `DELETE /assessments/{assessmentId}/reports/{assessmentReportId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Reports.DeleteAssessmentReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.DeleteAssessmentReportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assessmentId` | `path` | `string` | yes |
| `assessmentReportId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssessmentReports

- **Signature**: `listAssessmentReports(request?: Reports.ListAssessmentReportsRequest, options?: RequestOptions): ApiPromise<ListAssessmentReportsResponse, Reports.ListAssessmentReportsError>`
- **Wire**: `GET /assessmentReports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssessmentReportsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Reports.ListAssessmentReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.ListAssessmentReportsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAssessmentReportsResponse` | `listAssessmentReportsResponseSchema` | `src/models/list-assessment-reports-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

