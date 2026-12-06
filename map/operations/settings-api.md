<!-- Generated file — do not edit; regenerated with the SDK. -->

# SettingsApi — operations

Accessor: `client.settingsApi` · Source: `src/resources/settings-api.ts` · 2 operations · Request and error types: namespace `SettingsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSettings

- **Signature**: `getSettings(request: SettingsApi.GetSettingsRequest, options?: RequestOptions): ApiPromise<GetSettingsResponse, SettingsApi.GetSettingsError>`
- **Wire**: `GET /settings/{attribute}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSettingsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `SettingsApi.GetSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SettingsApi.GetSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `attribute` | `path` | `Attribute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Attribute` | `attributeSchema` | `src/models/attribute.ts` |
| `GetSettingsResponse` | `getSettingsResponseSchema` | `src/models/get-settings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

### updateSettings

- **Signature**: `updateSettings(request?: SettingsApi.UpdateSettingsRequest, options?: RequestOptions): ApiPromise<UpdateSettingsResponse, SettingsApi.UpdateSettingsError>`
- **Wire**: `PUT /settings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSettingsResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `SettingsApi.UpdateSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SettingsApi.UpdateSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SettingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SettingsRequest` | `settingsRequestSchema` | `src/models/settings-request.ts` |
| `UpdateSettingsResponse` | `updateSettingsResponseSchema` | `src/models/update-settings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

