<!-- Generated file — do not edit; regenerated with the SDK. -->

# Account — operations

Accessor: `client.account` · Source: `src/resources/account.ts` · 6 operations · Request and error types: namespace `Account`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-audit-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterAccount

- **Signature**: `deregisterAccount(options?: RequestOptions): ApiPromise<DeregisterAccountResponse, Account.DeregisterAccountError>`
- **Wire**: `POST /account/deregisterAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterAccountResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Account.DeregisterAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DeregisterAccountResponse` | `deregisterAccountResponseSchema` | `src/models/deregister-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deregisterOrganizationAdminAccount

- **Signature**: `deregisterOrganizationAdminAccount(request?: Account.DeregisterOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Account.DeregisterOrganizationAdminAccountError>`
- **Wire**: `POST /account/deregisterOrganizationAdminAccount`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Account.DeregisterOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.DeregisterOrganizationAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountDeregisterOrganizationAdminAccountRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountDeregisterOrganizationAdminAccountRequest` | `accountDeregisterOrganizationAdminAccountRequestSchema` | `src/models/account-deregister-organization-admin-account-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAccountStatus

- **Signature**: `getAccountStatus(options?: RequestOptions): ApiPromise<GetAccountStatusResponse, Account.GetAccountStatusError>`
- **Wire**: `GET /account/status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAccountStatusResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Account.GetAccountStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAccountStatusResponse` | `getAccountStatusResponseSchema` | `src/models/get-account-status-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

### getOrganizationAdminAccount

- **Signature**: `getOrganizationAdminAccount(options?: RequestOptions): ApiPromise<GetOrganizationAdminAccountResponse, Account.GetOrganizationAdminAccountError>`
- **Wire**: `GET /account/organizationAdminAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrganizationAdminAccountResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Account.GetOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrganizationAdminAccountResponse` | `getOrganizationAdminAccountResponseSchema` | `src/models/get-organization-admin-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### registerAccount

- **Signature**: `registerAccount(request?: Account.RegisterAccountRequest, options?: RequestOptions): ApiPromise<RegisterAccountResponse, Account.RegisterAccountError>`
- **Wire**: `POST /account/registerAccount`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterAccountResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Account.RegisterAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.RegisterAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountRegisterAccountRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountRegisterAccountRequest` | `accountRegisterAccountRequestSchema` | `src/models/account-register-account-request.ts` |
| `RegisterAccountResponse` | `registerAccountResponseSchema` | `src/models/register-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### registerOrganizationAdminAccount

- **Signature**: `registerOrganizationAdminAccount(request?: Account.RegisterOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise<RegisterOrganizationAdminAccountResponse, Account.RegisterOrganizationAdminAccountError>`
- **Wire**: `POST /account/registerOrganizationAdminAccount`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterOrganizationAdminAccountResponse`
- **Error**: `AmazonAuditManagerError` with `kind: "api"`, an instance of `Account.RegisterOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.RegisterOrganizationAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountRegisterOrganizationAdminAccountRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountRegisterOrganizationAdminAccountRequest` | `accountRegisterOrganizationAdminAccountRequestSchema` | `src/models/account-register-organization-admin-account-request.ts` |
| `RegisterOrganizationAdminAccountResponse` | `registerOrganizationAdminAccountResponseSchema` | `src/models/register-organization-admin-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

