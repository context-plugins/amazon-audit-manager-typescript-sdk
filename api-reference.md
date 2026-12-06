# Reference

> Source: [AmazonAuditManagerClient](src/client.ts)

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>deregisterAccount(options?: RequestOptions): ApiPromise&lt;DeregisterAccountResponse, Account.DeregisterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters an account in Audit Manager. Before you deregister, you can use the UpdateSettings API operation to set your preferred data retention policy. By default, Audit Manager retains your data. If you want to delete your data, you can use the DeregistrationPolicy attribute to request the deletion of your data. For more information about data retention, see Data Protection in the Audit Manager User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.deregisterAccount();
  // TODO: Handle 'response' of type DeregisterAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.DeregisterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.deregisterAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.deregisterAccount()`

- **OnSuccess**: <code>[DeregisterAccountResponse](src/models/deregister-account-response.ts)</code>
- **OnError**: throws <code>[Account.DeregisterAccountError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.deregisterAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterAccountResponse, Account.DeregisterAccountError&gt;</code>, with `result.value` of type <code>[DeregisterAccountResponse](src/models/deregister-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterOrganizationAdminAccount(request?: Account.DeregisterOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Account.DeregisterOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. When you remove a delegated administrator from your Audit Manager settings, you continue to have access to the evidence that you previously collected under that account. This is also the case when you deregister a delegated administrator from Organizations. However, Audit Manager stops collecting and attaching evidence to that delegated administrator account moving forward. Keep in mind the following cleanup task if you use evidence finder: Before you use your management account to remove a delegated administrator, make sure that the current delegated administrator account signs in to Audit Manager and disables evidence finder first. Disabling evidence finder automatically deletes the event data store that was created in their account when they enabled evidence finder. If this task isn’t completed, the event data store remains in their account. In this case, we recommend that the original delegated administrator goes to CloudTrail Lake and manually deletes the event data store. This cleanup task is necessary to ensure that you don't end up with multiple event data stores. Audit Manager

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.deregisterOrganizationAdminAccount();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Account.DeregisterOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.deregisterOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountDeregisterOrganizationAdminAccountRequest](src/models/account-deregister-organization-admin-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.deregisterOrganizationAdminAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Account.DeregisterOrganizationAdminAccountError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.deregisterOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Account.DeregisterOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountStatus(options?: RequestOptions): ApiPromise&lt;GetAccountStatusResponse, Account.GetAccountStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the registration status of an account in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.getAccountStatus();
  // TODO: Handle 'response' of type GetAccountStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.GetAccountStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.getAccountStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAccountStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getAccountStatus()`

- **OnSuccess**: <code>[GetAccountStatusResponse](src/models/get-account-status-response.ts)</code>
- **OnError**: throws <code>[Account.GetAccountStatusError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getAccountStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAccountStatusResponse, Account.GetAccountStatusError&gt;</code>, with `result.value` of type <code>[GetAccountStatusResponse](src/models/get-account-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrganizationAdminAccount(options?: RequestOptions): ApiPromise&lt;GetOrganizationAdminAccountResponse, Account.GetOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the name of the delegated Amazon Web Services administrator account for a specified organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.getOrganizationAdminAccount();
  // TODO: Handle 'response' of type GetOrganizationAdminAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.GetOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.getOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrganizationAdminAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getOrganizationAdminAccount()`

- **OnSuccess**: <code>[GetOrganizationAdminAccountResponse](src/models/get-organization-admin-account-response.ts)</code>
- **OnError**: throws <code>[Account.GetOrganizationAdminAccountError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getOrganizationAdminAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrganizationAdminAccountResponse, Account.GetOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>[GetOrganizationAdminAccountResponse](src/models/get-organization-admin-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerAccount(request?: Account.RegisterAccountRequest, options?: RequestOptions): ApiPromise&lt;RegisterAccountResponse, Account.RegisterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables Audit Manager for the specified Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.registerAccount();
  // TODO: Handle 'response' of type RegisterAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.RegisterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.registerAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountRegisterAccountRequest](src/models/account-register-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.registerAccount(request)`

- **OnSuccess**: <code>[RegisterAccountResponse](src/models/register-account-response.ts)</code>
- **OnError**: throws <code>[Account.RegisterAccountError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.registerAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterAccountResponse, Account.RegisterAccountError&gt;</code>, with `result.value` of type <code>[RegisterAccountResponse](src/models/register-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerOrganizationAdminAccount(request?: Account.RegisterOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;RegisterOrganizationAdminAccountResponse, Account.RegisterOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.registerOrganizationAdminAccount();
  // TODO: Handle 'response' of type RegisterOrganizationAdminAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.RegisterOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.registerOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterOrganizationAdminAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountRegisterOrganizationAdminAccountRequest](src/models/account-register-organization-admin-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.registerOrganizationAdminAccount(request)`

- **OnSuccess**: <code>[RegisterOrganizationAdminAccountResponse](src/models/register-organization-admin-account-response.ts)</code>
- **OnError**: throws <code>[Account.RegisterOrganizationAdminAccountError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.registerOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterOrganizationAdminAccountResponse, Account.RegisterOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>[RegisterOrganizationAdminAccountResponse](src/models/register-organization-admin-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Assessmentframeworksharerequests

> Source: [Assessmentframeworksharerequests](src/resources/assessmentframeworksharerequests.ts)

<details>
<summary><code>deleteAssessmentFrameworkShare(request: Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a share request for a custom framework in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessmentframeworksharerequests.deleteAssessmentFrameworkShare({
    requestId: "some example string",
    requestType: RequestType.Sent,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentframeworksharerequests
  .deleteAssessmentFrameworkShare({ requestId: "some example string", requestType: RequestType.Sent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>requestId</code> | <code>string</code> | The unique identifier for the share request to be deleted. |
| <code>requestType</code> | <code>[RequestType](src/models/request-type.ts)</code> | Specifies whether the share request is a sent request or a received request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentframeworksharerequests.deleteAssessmentFrameworkShare(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError](src/resources/assessmentframeworksharerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentframeworksharerequests.deleteAssessmentFrameworkShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Assessmentframeworksharerequests.DeleteAssessmentFrameworkShareError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentFrameworkShareRequests(request: Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsRequest, options?: RequestOptions): ApiPromise&lt;ListAssessmentFrameworkShareRequestsResponse, Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of sent or received share requests for custom frameworks in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessmentframeworksharerequests.listAssessmentFrameworkShareRequests({
    requestType: RequestType.Sent,
  });
  // TODO: Handle 'response' of type ListAssessmentFrameworkShareRequestsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentframeworksharerequests
  .listAssessmentFrameworkShareRequests({ requestType: RequestType.Sent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssessmentFrameworkShareRequestsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>requestType</code> | <code>[RequestType](src/models/request-type.ts)</code> | Specifies whether the share request is a sent request or a received request. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentframeworksharerequests.listAssessmentFrameworkShareRequests(request)`

- **OnSuccess**: <code>[ListAssessmentFrameworkShareRequestsResponse](src/models/list-assessment-framework-share-requests-response.ts)</code>
- **OnError**: throws <code>[Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError](src/resources/assessmentframeworksharerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentframeworksharerequests.listAssessmentFrameworkShareRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssessmentFrameworkShareRequestsResponse, Assessmentframeworksharerequests.ListAssessmentFrameworkShareRequestsError&gt;</code>, with `result.value` of type <code>[ListAssessmentFrameworkShareRequestsResponse](src/models/list-assessment-framework-share-requests-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessmentFrameworkShare(request: Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssessmentFrameworkShareResponse, Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a share request for a custom framework in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessmentframeworksharerequests.updateAssessmentFrameworkShare({
    requestId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAssessmentFrameworkShareResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentframeworksharerequests
  .updateAssessmentFrameworkShare({ requestId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssessmentFrameworkShareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>requestId</code> | <code>string</code> | The unique identifier for the share request. |
| <code>body?</code> | <code>[AssessmentFrameworkShareRequestsRequest](src/models/assessment-framework-share-requests-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentframeworksharerequests.updateAssessmentFrameworkShare(request)`

- **OnSuccess**: <code>[UpdateAssessmentFrameworkShareResponse](src/models/update-assessment-framework-share-response.ts)</code>
- **OnError**: throws <code>[Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError](src/resources/assessmentframeworksharerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentframeworksharerequests.updateAssessmentFrameworkShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssessmentFrameworkShareResponse, Assessmentframeworksharerequests.UpdateAssessmentFrameworkShareError&gt;</code>, with `result.value` of type <code>[UpdateAssessmentFrameworkShareResponse](src/models/update-assessment-framework-share-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Assessments

> Source: [Assessments](src/resources/assessments.ts)

<details>
<summary><code>createAssessment(request?: Assessments.CreateAssessmentRequest, options?: RequestOptions): ApiPromise&lt;CreateAssessmentResponse, Assessments.CreateAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessments.createAssessment();
  // TODO: Handle 'response' of type CreateAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessments.CreateAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessments.createAssessment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssessmentsRequest](src/models/assessments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessments.createAssessment(request)`

- **OnSuccess**: <code>[CreateAssessmentResponse](src/models/create-assessment-response.ts)</code>
- **OnError**: throws <code>[Assessments.CreateAssessmentError](src/resources/assessments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessments.createAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssessmentResponse, Assessments.CreateAssessmentError&gt;</code>, with `result.value` of type <code>[CreateAssessmentResponse](src/models/create-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssessment(request: Assessments.DeleteAssessmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Assessments.DeleteAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessments.deleteAssessment({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Assessments.DeleteAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessments
  .deleteAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessments.deleteAssessment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Assessments.DeleteAssessmentError](src/resources/assessments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessments.deleteAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Assessments.DeleteAssessmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssessment(request: Assessments.GetAssessmentRequest, options?: RequestOptions): ApiPromise&lt;GetAssessmentResponse, Assessments.GetAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specified assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessments.getAssessment({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type GetAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessments.GetAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessments.getAssessment({ assessmentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessments.getAssessment(request)`

- **OnSuccess**: <code>[GetAssessmentResponse](src/models/get-assessment-response.ts)</code>
- **OnError**: throws <code>[Assessments.GetAssessmentError](src/resources/assessments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessments.getAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssessmentResponse, Assessments.GetAssessmentError&gt;</code>, with `result.value` of type <code>[GetAssessmentResponse](src/models/get-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessments(request?: Assessments.ListAssessmentsRequest, options?: RequestOptions): ApiPromise&lt;ListAssessmentsResponse, Assessments.ListAssessmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of current and past assessments from Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessments.listAssessments();
  // TODO: Handle 'response' of type ListAssessmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessments.ListAssessmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessments.listAssessments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssessmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusListAssessments](src/models/status-list-assessments.ts)</code> | The current status of the assessment. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessments.listAssessments(request)`

- **OnSuccess**: <code>[ListAssessmentsResponse](src/models/list-assessments-response.ts)</code>
- **OnError**: throws <code>[Assessments.ListAssessmentsError](src/resources/assessments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessments.listAssessments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssessmentsResponse, Assessments.ListAssessmentsError&gt;</code>, with `result.value` of type <code>[ListAssessmentsResponse](src/models/list-assessments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessment(request: Assessments.UpdateAssessmentRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssessmentResponse, Assessments.UpdateAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Edits an Audit Manager assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessments.updateAssessment({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type UpdateAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessments.UpdateAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessments
  .updateAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsRequestUpdateAssessment](src/models/assessments-request-update-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessments.updateAssessment(request)`

- **OnSuccess**: <code>[UpdateAssessmentResponse](src/models/update-assessment-response.ts)</code>
- **OnError**: throws <code>[Assessments.UpdateAssessmentError](src/resources/assessments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessments.updateAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssessmentResponse, Assessments.UpdateAssessmentError&gt;</code>, with `result.value` of type <code>[UpdateAssessmentResponse](src/models/update-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessmentStatus(request: Assessments.UpdateAssessmentStatusRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssessmentStatusResponse, Assessments.UpdateAssessmentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of an assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assessments.updateAssessmentStatus({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type UpdateAssessmentStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Assessments.UpdateAssessmentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessments
  .updateAssessmentStatus({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssessmentStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsStatusRequest](src/models/assessments-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessments.updateAssessmentStatus(request)`

- **OnSuccess**: <code>[UpdateAssessmentStatusResponse](src/models/update-assessment-status-response.ts)</code>
- **OnError**: throws <code>[Assessments.UpdateAssessmentStatusError](src/resources/assessments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessments.updateAssessmentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssessmentStatusResponse, Assessments.UpdateAssessmentStatusError&gt;</code>, with `result.value` of type <code>[UpdateAssessmentStatusResponse](src/models/update-assessment-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Controls

> Source: [Controls](src/resources/controls.ts)

<details>
<summary><code>createControl(request?: Controls.CreateControlRequest, options?: RequestOptions): ApiPromise&lt;CreateControlResponse, Controls.CreateControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new custom control in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.createControl();
  // TODO: Handle 'response' of type CreateControlResponse
} catch (err) {
  // TODO: Handle 'err' of type Controls.CreateControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.createControl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ControlsRequest](src/models/controls-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.createControl(request)`

- **OnSuccess**: <code>[CreateControlResponse](src/models/create-control-response.ts)</code>
- **OnError**: throws <code>[Controls.CreateControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.createControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateControlResponse, Controls.CreateControlError&gt;</code>, with `result.value` of type <code>[CreateControlResponse](src/models/create-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteControl(request: Controls.DeleteControlRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Controls.DeleteControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a custom control in Audit Manager. When you invoke this operation, the custom control is deleted from any frameworks or assessments that it’s currently part of. As a result, Audit Manager will stop collecting evidence for that custom control in all of your assessments. This includes assessments that you previously created before you deleted the custom control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.deleteControl({ controlId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Controls.DeleteControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.deleteControl({ controlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>controlId</code> | <code>string</code> | The unique identifier for the control. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.deleteControl(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Controls.DeleteControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.deleteControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Controls.DeleteControlError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getControl(request: Controls.GetControlRequest, options?: RequestOptions): ApiPromise&lt;GetControlResponse, Controls.GetControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specified control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.getControl({ controlId: "some example string" });
  // TODO: Handle 'response' of type GetControlResponse
} catch (err) {
  // TODO: Handle 'err' of type Controls.GetControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.getControl({ controlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>controlId</code> | <code>string</code> | The identifier for the control. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.getControl(request)`

- **OnSuccess**: <code>[GetControlResponse](src/models/get-control-response.ts)</code>
- **OnError**: throws <code>[Controls.GetControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.getControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetControlResponse, Controls.GetControlError&gt;</code>, with `result.value` of type <code>[GetControlResponse](src/models/get-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listControls(request: Controls.ListControlsRequest, options?: RequestOptions): ApiPromise&lt;ListControlsResponse, Controls.ListControlsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of controls from Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.listControls({ controlType: ControlType.Standard });
  // TODO: Handle 'response' of type ListControlsResponse
} catch (err) {
  // TODO: Handle 'err' of type Controls.ListControlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.listControls({ controlType: ControlType.Standard }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListControlsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>controlType</code> | <code>[ControlType](src/models/control-type.ts)</code> | A filter that narrows the list of controls to a specific type. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results on a page or for an API request call. |
| <code>controlCatalogId?</code> | <code>string</code> | A filter that narrows the list of controls to a specific resource from the Amazon Web Services Control Catalog. To use this parameter, specify the ARN of the Control Catalog resource. You can specify either a control domain, a control objective, or a common control. For information about how to find the ARNs for these resources, see ListDomains , ListObjectives , and ListCommonControls . You can only filter by one Control Catalog resource at a time. Specifying multiple resource ARNs isn’t currently supported. If you want to filter by more than one ARN, we recommend that you run the ListControl |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.listControls(request)`

- **OnSuccess**: <code>[ListControlsResponse](src/models/list-controls-response.ts)</code>
- **OnError**: throws <code>[Controls.ListControlsError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.listControls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListControlsResponse, Controls.ListControlsError&gt;</code>, with `result.value` of type <code>[ListControlsResponse](src/models/list-controls-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessmentControl(request: Controls.UpdateAssessmentControlRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssessmentControlResponse, Controls.UpdateAssessmentControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a control within an assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.updateAssessmentControl({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAssessmentControlResponse
} catch (err) {
  // TODO: Handle 'err' of type Controls.UpdateAssessmentControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls
  .updateAssessmentControl({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssessmentControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The unique identifier for the control set. |
| <code>controlId</code> | <code>string</code> | The unique identifier for the control. |
| <code>body?</code> | <code>[AssessmentsControlSetsControlsControlIdRequest](src/models/assessments-control-sets-controls-control-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.updateAssessmentControl(request)`

- **OnSuccess**: <code>[UpdateAssessmentControlResponse](src/models/update-assessment-control-response.ts)</code>
- **OnError**: throws <code>[Controls.UpdateAssessmentControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.updateAssessmentControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssessmentControlResponse, Controls.UpdateAssessmentControlError&gt;</code>, with `result.value` of type <code>[UpdateAssessmentControlResponse](src/models/update-assessment-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateControl(request: Controls.UpdateControlRequest, options?: RequestOptions): ApiPromise&lt;UpdateControlResponse, Controls.UpdateControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a custom control in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.updateControl({ controlId: "some example string" });
  // TODO: Handle 'response' of type UpdateControlResponse
} catch (err) {
  // TODO: Handle 'err' of type Controls.UpdateControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.updateControl({ controlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>controlId</code> | <code>string</code> | The identifier for the control. |
| <code>body?</code> | <code>[ControlsRequestUpdateControl](src/models/controls-request-update-control.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.updateControl(request)`

- **OnSuccess**: <code>[UpdateControlResponse](src/models/update-control-response.ts)</code>
- **OnError**: throws <code>[Controls.UpdateControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.updateControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateControlResponse, Controls.UpdateControlError&gt;</code>, with `result.value` of type <code>[UpdateControlResponse](src/models/update-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Delegations

> Source: [Delegations](src/resources/delegations.ts)

<details>
<summary><code>batchCreateDelegationByAssessment(request: Delegations.BatchCreateDelegationByAssessmentRequest, options?: RequestOptions): ApiPromise&lt;BatchCreateDelegationByAssessmentResponse, Delegations.BatchCreateDelegationByAssessmentApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a batch of delegations for an assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegations.batchCreateDelegationByAssessment({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type BatchCreateDelegationByAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegations.BatchCreateDelegationByAssessmentApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegations
  .batchCreateDelegationByAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchCreateDelegationByAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsDelegationsRequest](src/models/assessments-delegations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegations.batchCreateDelegationByAssessment(request)`

- **OnSuccess**: <code>[BatchCreateDelegationByAssessmentResponse](src/models/batch-create-delegation-by-assessment-response.ts)</code>
- **OnError**: throws <code>[Delegations.BatchCreateDelegationByAssessmentApiError](src/resources/delegations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegations.batchCreateDelegationByAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchCreateDelegationByAssessmentResponse, Delegations.BatchCreateDelegationByAssessmentApiError&gt;</code>, with `result.value` of type <code>[BatchCreateDelegationByAssessmentResponse](src/models/batch-create-delegation-by-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteDelegationByAssessment(request: Delegations.BatchDeleteDelegationByAssessmentRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteDelegationByAssessmentResponse, Delegations.BatchDeleteDelegationByAssessmentApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a batch of delegations for an assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegations.batchDeleteDelegationByAssessment({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type BatchDeleteDelegationByAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegations.BatchDeleteDelegationByAssessmentApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegations
  .batchDeleteDelegationByAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteDelegationByAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsDelegationsRequestBatchDeleteDelegationByAssessment](src/models/assessments-delegations-request-batch-delete-delegation-by-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegations.batchDeleteDelegationByAssessment(request)`

- **OnSuccess**: <code>[BatchDeleteDelegationByAssessmentResponse](src/models/batch-delete-delegation-by-assessment-response.ts)</code>
- **OnError**: throws <code>[Delegations.BatchDeleteDelegationByAssessmentApiError](src/resources/delegations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegations.batchDeleteDelegationByAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteDelegationByAssessmentResponse, Delegations.BatchDeleteDelegationByAssessmentApiError&gt;</code>, with `result.value` of type <code>[BatchDeleteDelegationByAssessmentResponse](src/models/batch-delete-delegation-by-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDelegations(request?: Delegations.GetDelegationsRequest, options?: RequestOptions): ApiPromise&lt;GetDelegationsResponse, Delegations.GetDelegationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of delegations from an audit owner to a delegate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegations.getDelegations();
  // TODO: Handle 'response' of type GetDelegationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegations.GetDelegationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegations.getDelegations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDelegationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegations.getDelegations(request)`

- **OnSuccess**: <code>[GetDelegationsResponse](src/models/get-delegations-response.ts)</code>
- **OnError**: throws <code>[Delegations.GetDelegationsError](src/resources/delegations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegations.getDelegations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDelegationsResponse, Delegations.GetDelegationsError&gt;</code>, with `result.value` of type <code>[GetDelegationsResponse](src/models/get-delegations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EvidenceApi

> Source: [EvidenceApi](src/resources/evidence-api.ts)

<details>
<summary><code>batchImportEvidenceToAssessmentControl(request: EvidenceApi.BatchImportEvidenceToAssessmentControlRequest, options?: RequestOptions): ApiPromise&lt;BatchImportEvidenceToAssessmentControlResponse, EvidenceApi.BatchImportEvidenceToAssessmentControlApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more pieces of evidence to a control in an Audit Manager assessment. You can import manual evidence from any S3 bucket by specifying the S3 URI of the object. You can also upload a file from your browser, or enter plain text in response to a risk assessment question. The following restrictions apply to this action: manualEvidence can be only one of the following: evidenceFileName, s3ResourcePath, or textResponse Maximum size of an individual evidence file: 100 MB Number of daily manual evidence uploads per control: 100 Supported file formats: See Supported file types for manual evidence in the Audit Manager User Guide For more information about Audit Manager service restrictions, see Quotas and restrictions for Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.evidenceApi.batchImportEvidenceToAssessmentControl({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  });
  // TODO: Handle 'response' of type BatchImportEvidenceToAssessmentControlResponse
} catch (err) {
  // TODO: Handle 'err' of type EvidenceApi.BatchImportEvidenceToAssessmentControlApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.evidenceApi
  .batchImportEvidenceToAssessmentControl({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchImportEvidenceToAssessmentControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The identifier for the control set. |
| <code>controlId</code> | <code>string</code> | The identifier for the control. |
| <code>body?</code> | <code>[AssessmentsControlSetsControlsControlIdEvidenceRequest](src/models/assessments-control-sets-controls-control-id-evidence-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.evidenceApi.batchImportEvidenceToAssessmentControl(request)`

- **OnSuccess**: <code>[BatchImportEvidenceToAssessmentControlResponse](src/models/batch-import-evidence-to-assessment-control-response.ts)</code>
- **OnError**: throws <code>[EvidenceApi.BatchImportEvidenceToAssessmentControlApiError](src/resources/evidence-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.evidenceApi.batchImportEvidenceToAssessmentControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchImportEvidenceToAssessmentControlResponse, EvidenceApi.BatchImportEvidenceToAssessmentControlApiError&gt;</code>, with `result.value` of type <code>[BatchImportEvidenceToAssessmentControlResponse](src/models/batch-import-evidence-to-assessment-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidence(request: EvidenceApi.GetEvidenceRequest, options?: RequestOptions): ApiPromise&lt;GetEvidenceResponse, EvidenceApi.GetEvidenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specified evidence item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.evidenceApi.getEvidence({
    assessmentId: "some example string",
    controlSetId: "some example string",
    evidenceFolderId: "some example string",
    evidenceId: "some example string",
  });
  // TODO: Handle 'response' of type GetEvidenceResponse
} catch (err) {
  // TODO: Handle 'err' of type EvidenceApi.GetEvidenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.evidenceApi
  .getEvidence({
    assessmentId: "some example string",
    controlSetId: "some example string",
    evidenceFolderId: "some example string",
    evidenceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The unique identifier for the control set. |
| <code>evidenceFolderId</code> | <code>string</code> | The unique identifier for the folder that the evidence is stored in. |
| <code>evidenceId</code> | <code>string</code> | The unique identifier for the evidence. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.evidenceApi.getEvidence(request)`

- **OnSuccess**: <code>[GetEvidenceResponse](src/models/get-evidence-response.ts)</code>
- **OnError**: throws <code>[EvidenceApi.GetEvidenceError](src/resources/evidence-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.evidenceApi.getEvidence(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceResponse, EvidenceApi.GetEvidenceError&gt;</code>, with `result.value` of type <code>[GetEvidenceResponse](src/models/get-evidence-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidenceByEvidenceFolder(request: EvidenceApi.GetEvidenceByEvidenceFolderRequest, options?: RequestOptions): ApiPromise&lt;GetEvidenceByEvidenceFolderResponse, EvidenceApi.GetEvidenceByEvidenceFolderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all evidence from a specified evidence folder in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.evidenceApi.getEvidenceByEvidenceFolder({
    assessmentId: "some example string",
    controlSetId: "some example string",
    evidenceFolderId: "some example string",
  });
  // TODO: Handle 'response' of type GetEvidenceByEvidenceFolderResponse
} catch (err) {
  // TODO: Handle 'err' of type EvidenceApi.GetEvidenceByEvidenceFolderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.evidenceApi
  .getEvidenceByEvidenceFolder({
    assessmentId: "some example string",
    controlSetId: "some example string",
    evidenceFolderId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceByEvidenceFolderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The identifier for the control set. |
| <code>evidenceFolderId</code> | <code>string</code> | The unique identifier for the folder that the evidence is stored in. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.evidenceApi.getEvidenceByEvidenceFolder(request)`

- **OnSuccess**: <code>[GetEvidenceByEvidenceFolderResponse](src/models/get-evidence-by-evidence-folder-response.ts)</code>
- **OnError**: throws <code>[EvidenceApi.GetEvidenceByEvidenceFolderError](src/resources/evidence-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.evidenceApi.getEvidenceByEvidenceFolder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceByEvidenceFolderResponse, EvidenceApi.GetEvidenceByEvidenceFolderError&gt;</code>, with `result.value` of type <code>[GetEvidenceByEvidenceFolderResponse](src/models/get-evidence-by-evidence-folder-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidenceFoldersByAssessmentControl(request: EvidenceApi.GetEvidenceFoldersByAssessmentControlRequest, options?: RequestOptions): ApiPromise&lt;GetEvidenceFoldersByAssessmentControlResponse, EvidenceApi.GetEvidenceFoldersByAssessmentControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of evidence folders that are associated with a specified control in an Audit Manager assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.evidenceApi.getEvidenceFoldersByAssessmentControl({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  });
  // TODO: Handle 'response' of type GetEvidenceFoldersByAssessmentControlResponse
} catch (err) {
  // TODO: Handle 'err' of type EvidenceApi.GetEvidenceFoldersByAssessmentControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.evidenceApi
  .getEvidenceFoldersByAssessmentControl({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceFoldersByAssessmentControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The identifier for the control set. |
| <code>controlId</code> | <code>string</code> | The identifier for the control. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.evidenceApi.getEvidenceFoldersByAssessmentControl(request)`

- **OnSuccess**: <code>[GetEvidenceFoldersByAssessmentControlResponse](src/models/get-evidence-folders-by-assessment-control-response.ts)</code>
- **OnError**: throws <code>[EvidenceApi.GetEvidenceFoldersByAssessmentControlError](src/resources/evidence-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.evidenceApi.getEvidenceFoldersByAssessmentControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceFoldersByAssessmentControlResponse, EvidenceApi.GetEvidenceFoldersByAssessmentControlError&gt;</code>, with `result.value` of type <code>[GetEvidenceFoldersByAssessmentControlResponse](src/models/get-evidence-folders-by-assessment-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Frameworks

> Source: [Frameworks](src/resources/frameworks.ts)

<details>
<summary><code>createAssessmentFramework(request?: Frameworks.CreateAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise&lt;CreateAssessmentFrameworkResponse, Frameworks.CreateAssessmentFrameworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom framework in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.frameworks.createAssessmentFramework();
  // TODO: Handle 'response' of type CreateAssessmentFrameworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Frameworks.CreateAssessmentFrameworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.frameworks.createAssessmentFramework().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssessmentFrameworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssessmentFrameworksRequest](src/models/assessment-frameworks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.frameworks.createAssessmentFramework(request)`

- **OnSuccess**: <code>[CreateAssessmentFrameworkResponse](src/models/create-assessment-framework-response.ts)</code>
- **OnError**: throws <code>[Frameworks.CreateAssessmentFrameworkError](src/resources/frameworks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.frameworks.createAssessmentFramework(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssessmentFrameworkResponse, Frameworks.CreateAssessmentFrameworkError&gt;</code>, with `result.value` of type <code>[CreateAssessmentFrameworkResponse](src/models/create-assessment-framework-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssessmentFramework(request: Frameworks.DeleteAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Frameworks.DeleteAssessmentFrameworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a custom framework in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.frameworks.deleteAssessmentFramework({ frameworkId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Frameworks.DeleteAssessmentFrameworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.frameworks
  .deleteAssessmentFramework({ frameworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>frameworkId</code> | <code>string</code> | The identifier for the custom framework. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.frameworks.deleteAssessmentFramework(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Frameworks.DeleteAssessmentFrameworkError](src/resources/frameworks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.frameworks.deleteAssessmentFramework(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Frameworks.DeleteAssessmentFrameworkError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssessmentFramework(request: Frameworks.GetAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise&lt;GetAssessmentFrameworkResponse, Frameworks.GetAssessmentFrameworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specified framework.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.frameworks.getAssessmentFramework({ frameworkId: "some example string" });
  // TODO: Handle 'response' of type GetAssessmentFrameworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Frameworks.GetAssessmentFrameworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.frameworks
  .getAssessmentFramework({ frameworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssessmentFrameworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>frameworkId</code> | <code>string</code> | The identifier for the framework. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.frameworks.getAssessmentFramework(request)`

- **OnSuccess**: <code>[GetAssessmentFrameworkResponse](src/models/get-assessment-framework-response.ts)</code>
- **OnError**: throws <code>[Frameworks.GetAssessmentFrameworkError](src/resources/frameworks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.frameworks.getAssessmentFramework(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssessmentFrameworkResponse, Frameworks.GetAssessmentFrameworkError&gt;</code>, with `result.value` of type <code>[GetAssessmentFrameworkResponse](src/models/get-assessment-framework-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentFrameworks(request: Frameworks.ListAssessmentFrameworksRequest, options?: RequestOptions): ApiPromise&lt;ListAssessmentFrameworksResponse, Frameworks.ListAssessmentFrameworksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the frameworks that are available in the Audit Manager framework library.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.frameworks.listAssessmentFrameworks({
    frameworkType: FrameworkType.Standard,
  });
  // TODO: Handle 'response' of type ListAssessmentFrameworksResponse
} catch (err) {
  // TODO: Handle 'err' of type Frameworks.ListAssessmentFrameworksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.frameworks
  .listAssessmentFrameworks({ frameworkType: FrameworkType.Standard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssessmentFrameworksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>frameworkType</code> | <code>[FrameworkType](src/models/framework-type.ts)</code> | The type of framework, such as a standard framework or a custom framework. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.frameworks.listAssessmentFrameworks(request)`

- **OnSuccess**: <code>[ListAssessmentFrameworksResponse](src/models/list-assessment-frameworks-response.ts)</code>
- **OnError**: throws <code>[Frameworks.ListAssessmentFrameworksError](src/resources/frameworks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.frameworks.listAssessmentFrameworks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssessmentFrameworksResponse, Frameworks.ListAssessmentFrameworksError&gt;</code>, with `result.value` of type <code>[ListAssessmentFrameworksResponse](src/models/list-assessment-frameworks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessmentFramework(request: Frameworks.UpdateAssessmentFrameworkRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssessmentFrameworkResponse, Frameworks.UpdateAssessmentFrameworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a custom framework in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.frameworks.updateAssessmentFramework({ frameworkId: "some example string" });
  // TODO: Handle 'response' of type UpdateAssessmentFrameworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Frameworks.UpdateAssessmentFrameworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.frameworks
  .updateAssessmentFramework({ frameworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssessmentFrameworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>frameworkId</code> | <code>string</code> | The unique identifier for the framework. |
| <code>body?</code> | <code>[AssessmentFrameworksRequestUpdateAssessmentFramework](src/models/assessment-frameworks-request-update-assessment-framework.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.frameworks.updateAssessmentFramework(request)`

- **OnSuccess**: <code>[UpdateAssessmentFrameworkResponse](src/models/update-assessment-framework-response.ts)</code>
- **OnError**: throws <code>[Frameworks.UpdateAssessmentFrameworkError](src/resources/frameworks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.frameworks.updateAssessmentFramework(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssessmentFrameworkResponse, Frameworks.UpdateAssessmentFrameworkError&gt;</code>, with `result.value` of type <code>[UpdateAssessmentFrameworkResponse](src/models/update-assessment-framework-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InsightsApi

> Source: [InsightsApi](src/resources/insights-api.ts)

<details>
<summary><code>getInsights(options?: RequestOptions): ApiPromise&lt;GetInsightsResponse, InsightsApi.GetInsightsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the latest analytics data for all your current active assessments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightsApi.getInsights();
  // TODO: Handle 'response' of type GetInsightsResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightsApi.GetInsightsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightsApi.getInsights().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInsightsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightsApi.getInsights()`

- **OnSuccess**: <code>[GetInsightsResponse](src/models/get-insights-response.ts)</code>
- **OnError**: throws <code>[InsightsApi.GetInsightsError](src/resources/insights-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightsApi.getInsights().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInsightsResponse, InsightsApi.GetInsightsError&gt;</code>, with `result.value` of type <code>[GetInsightsResponse](src/models/get-insights-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInsightsByAssessment(request: InsightsApi.GetInsightsByAssessmentRequest, options?: RequestOptions): ApiPromise&lt;GetInsightsByAssessmentResponse, InsightsApi.GetInsightsByAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the latest analytics data for a specific active assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightsApi.getInsightsByAssessment({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type GetInsightsByAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightsApi.GetInsightsByAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightsApi
  .getInsightsByAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInsightsByAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightsApi.getInsightsByAssessment(request)`

- **OnSuccess**: <code>[GetInsightsByAssessmentResponse](src/models/get-insights-by-assessment-response.ts)</code>
- **OnError**: throws <code>[InsightsApi.GetInsightsByAssessmentError](src/resources/insights-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightsApi.getInsightsByAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInsightsByAssessmentResponse, InsightsApi.GetInsightsByAssessmentError&gt;</code>, with `result.value` of type <code>[GetInsightsByAssessmentResponse](src/models/get-insights-by-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentControlInsightsByControlDomain(request: InsightsApi.ListAssessmentControlInsightsByControlDomainRequest, options?: RequestOptions): ApiPromise&lt;ListAssessmentControlInsightsByControlDomainResponse, InsightsApi.ListAssessmentControlInsightsByControlDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the latest analytics data for controls within a specific control domain and a specific active assessment. Control insights are listed only if the control belongs to the control domain and assessment that was specified. Moreover, the control must have collected evidence on the lastUpdated date of controlInsightsByAssessment. If neither of these conditions are met, no data is listed for that control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightsApi.listAssessmentControlInsightsByControlDomain({
    controlDomainId: "some example string",
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListAssessmentControlInsightsByControlDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightsApi.ListAssessmentControlInsightsByControlDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightsApi
  .listAssessmentControlInsightsByControlDomain({
    controlDomainId: "some example string",
    assessmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssessmentControlInsightsByControlDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>controlDomainId</code> | <code>string</code> | The unique identifier for the control domain. Audit Manager supports the control domains that are provided by Amazon Web Services Control Catalog. For information about how to find a list of available control domains, see ListDomains in the Amazon Web Services Control Catalog API Reference. |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the active assessment. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightsApi.listAssessmentControlInsightsByControlDomain(request)`

- **OnSuccess**: <code>[ListAssessmentControlInsightsByControlDomainResponse](src/models/list-assessment-control-insights-by-control-domain-response.ts)</code>
- **OnError**: throws <code>[InsightsApi.ListAssessmentControlInsightsByControlDomainError](src/resources/insights-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightsApi.listAssessmentControlInsightsByControlDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssessmentControlInsightsByControlDomainResponse, InsightsApi.ListAssessmentControlInsightsByControlDomainError&gt;</code>, with `result.value` of type <code>[ListAssessmentControlInsightsByControlDomainResponse](src/models/list-assessment-control-insights-by-control-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listControlDomainInsights(request?: InsightsApi.ListControlDomainInsightsRequest, options?: RequestOptions): ApiPromise&lt;ListControlDomainInsightsResponse, InsightsApi.ListControlDomainInsightsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the latest analytics data for control domains across all of your active assessments. Audit Manager supports the control domains that are provided by Amazon Web Services Control Catalog. For information about how to find a list of available control domains, see ListDomains in the Amazon Web Services Control Catalog API Reference. A control domain is listed only if at least one of the controls within that domain collected evidence on the lastUpdated date of controlDomainInsights. If this condition isn’t met, no data is listed for that control domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightsApi.listControlDomainInsights();
  // TODO: Handle 'response' of type ListControlDomainInsightsResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightsApi.ListControlDomainInsightsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightsApi.listControlDomainInsights().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListControlDomainInsightsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightsApi.listControlDomainInsights(request)`

- **OnSuccess**: <code>[ListControlDomainInsightsResponse](src/models/list-control-domain-insights-response.ts)</code>
- **OnError**: throws <code>[InsightsApi.ListControlDomainInsightsError](src/resources/insights-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightsApi.listControlDomainInsights(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListControlDomainInsightsResponse, InsightsApi.ListControlDomainInsightsError&gt;</code>, with `result.value` of type <code>[ListControlDomainInsightsResponse](src/models/list-control-domain-insights-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listControlDomainInsightsByAssessment(request: InsightsApi.ListControlDomainInsightsByAssessmentRequest, options?: RequestOptions): ApiPromise&lt;ListControlDomainInsightsByAssessmentResponse, InsightsApi.ListControlDomainInsightsByAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists analytics data for control domains within a specified active assessment. Audit Manager supports the control domains that are provided by Amazon Web Services Control Catalog. For information about how to find a list of available control domains, see ListDomains in the Amazon Web Services Control Catalog API Reference. A control domain is listed only if at least one of the controls within that domain collected evidence on the lastUpdated date of controlDomainInsights. If this condition isn’t met, no data is listed for that domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightsApi.listControlDomainInsightsByAssessment({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListControlDomainInsightsByAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightsApi.ListControlDomainInsightsByAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightsApi
  .listControlDomainInsightsByAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListControlDomainInsightsByAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the active assessment. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightsApi.listControlDomainInsightsByAssessment(request)`

- **OnSuccess**: <code>[ListControlDomainInsightsByAssessmentResponse](src/models/list-control-domain-insights-by-assessment-response.ts)</code>
- **OnError**: throws <code>[InsightsApi.ListControlDomainInsightsByAssessmentError](src/resources/insights-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightsApi.listControlDomainInsightsByAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListControlDomainInsightsByAssessmentResponse, InsightsApi.ListControlDomainInsightsByAssessmentError&gt;</code>, with `result.value` of type <code>[ListControlDomainInsightsByAssessmentResponse](src/models/list-control-domain-insights-by-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listControlInsightsByControlDomain(request: InsightsApi.ListControlInsightsByControlDomainRequest, options?: RequestOptions): ApiPromise&lt;ListControlInsightsByControlDomainResponse, InsightsApi.ListControlInsightsByControlDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the latest analytics data for controls within a specific control domain across all active assessments. Control insights are listed only if the control belongs to the control domain that was specified and the control collected evidence on the lastUpdated date of controlInsightsMetadata. If neither of these conditions are met, no data is listed for that control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightsApi.listControlInsightsByControlDomain({
    controlDomainId: "some example string",
  });
  // TODO: Handle 'response' of type ListControlInsightsByControlDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightsApi.ListControlInsightsByControlDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightsApi
  .listControlInsightsByControlDomain({ controlDomainId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListControlInsightsByControlDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>controlDomainId</code> | <code>string</code> | The unique identifier for the control domain. Audit Manager supports the control domains that are provided by Amazon Web Services Control Catalog. For information about how to find a list of available control domains, see ListDomains in the Amazon Web Services Control Catalog API Reference. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightsApi.listControlInsightsByControlDomain(request)`

- **OnSuccess**: <code>[ListControlInsightsByControlDomainResponse](src/models/list-control-insights-by-control-domain-response.ts)</code>
- **OnError**: throws <code>[InsightsApi.ListControlInsightsByControlDomainError](src/resources/insights-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightsApi.listControlInsightsByControlDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListControlInsightsByControlDomainResponse, InsightsApi.ListControlInsightsByControlDomainError&gt;</code>, with `result.value` of type <code>[ListControlInsightsByControlDomainResponse](src/models/list-control-insights-by-control-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateAssessmentReportEvidenceFolder(request: Operations.AssociateAssessmentReportEvidenceFolderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.AssociateAssessmentReportEvidenceFolderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates an evidence folder to an assessment report in an Audit Manager assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associateAssessmentReportEvidenceFolder({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateAssessmentReportEvidenceFolderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateAssessmentReportEvidenceFolder({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsAssociateToAssessmentReportRequest](src/models/assessments-associate-to-assessment-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateAssessmentReportEvidenceFolder(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.AssociateAssessmentReportEvidenceFolderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateAssessmentReportEvidenceFolder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.AssociateAssessmentReportEvidenceFolderError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchAssociateAssessmentReportEvidence(request: Operations.BatchAssociateAssessmentReportEvidenceRequest, options?: RequestOptions): ApiPromise&lt;BatchAssociateAssessmentReportEvidenceResponse, Operations.BatchAssociateAssessmentReportEvidenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a list of evidence to an assessment report in an Audit Manager assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchAssociateAssessmentReportEvidence({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type BatchAssociateAssessmentReportEvidenceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchAssociateAssessmentReportEvidenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchAssociateAssessmentReportEvidence({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateAssessmentReportEvidenceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsBatchAssociateToAssessmentReportRequest](src/models/assessments-batch-associate-to-assessment-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchAssociateAssessmentReportEvidence(request)`

- **OnSuccess**: <code>[BatchAssociateAssessmentReportEvidenceResponse](src/models/batch-associate-assessment-report-evidence-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchAssociateAssessmentReportEvidenceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchAssociateAssessmentReportEvidence(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateAssessmentReportEvidenceResponse, Operations.BatchAssociateAssessmentReportEvidenceError&gt;</code>, with `result.value` of type <code>[BatchAssociateAssessmentReportEvidenceResponse](src/models/batch-associate-assessment-report-evidence-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateAssessmentReportEvidence(request: Operations.BatchDisassociateAssessmentReportEvidenceRequest, options?: RequestOptions): ApiPromise&lt;BatchDisassociateAssessmentReportEvidenceResponse, Operations.BatchDisassociateAssessmentReportEvidenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a list of evidence from an assessment report in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchDisassociateAssessmentReportEvidence({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type BatchDisassociateAssessmentReportEvidenceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDisassociateAssessmentReportEvidenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchDisassociateAssessmentReportEvidence({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateAssessmentReportEvidenceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsBatchDisassociateFromAssessmentReportRequest](src/models/assessments-batch-disassociate-from-assessment-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDisassociateAssessmentReportEvidence(request)`

- **OnSuccess**: <code>[BatchDisassociateAssessmentReportEvidenceResponse](src/models/batch-disassociate-assessment-report-evidence-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchDisassociateAssessmentReportEvidenceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDisassociateAssessmentReportEvidence(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateAssessmentReportEvidenceResponse, Operations.BatchDisassociateAssessmentReportEvidenceError&gt;</code>, with `result.value` of type <code>[BatchDisassociateAssessmentReportEvidenceResponse](src/models/batch-disassociate-assessment-report-evidence-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateAssessmentReportEvidenceFolder(request: Operations.DisassociateAssessmentReportEvidenceFolderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisassociateAssessmentReportEvidenceFolderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates an evidence folder from the specified assessment report in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateAssessmentReportEvidenceFolder({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateAssessmentReportEvidenceFolderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateAssessmentReportEvidenceFolder({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsDisassociateFromAssessmentReportRequest](src/models/assessments-disassociate-from-assessment-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateAssessmentReportEvidenceFolder(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisassociateAssessmentReportEvidenceFolderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateAssessmentReportEvidenceFolder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisassociateAssessmentReportEvidenceFolderError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssessmentReportUrl(request: Operations.GetAssessmentReportUrlRequest, options?: RequestOptions): ApiPromise&lt;GetAssessmentReportUrlResponse, Operations.GetAssessmentReportUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the URL of an assessment report in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getAssessmentReportUrl({
    assessmentReportId: "some example string",
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetAssessmentReportUrlResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAssessmentReportUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAssessmentReportUrl({ assessmentReportId: "some example string", assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssessmentReportUrlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentReportId</code> | <code>string</code> | The unique identifier for the assessment report. |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAssessmentReportUrl(request)`

- **OnSuccess**: <code>[GetAssessmentReportUrlResponse](src/models/get-assessment-report-url-response.ts)</code>
- **OnError**: throws <code>[Operations.GetAssessmentReportUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAssessmentReportUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssessmentReportUrlResponse, Operations.GetAssessmentReportUrlError&gt;</code>, with `result.value` of type <code>[GetAssessmentReportUrlResponse](src/models/get-assessment-report-url-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getChangeLogs(request: Operations.GetChangeLogsRequest, options?: RequestOptions): ApiPromise&lt;GetChangeLogsResponse, Operations.GetChangeLogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of changelogs from Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getChangeLogs({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type GetChangeLogsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetChangeLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getChangeLogs({ assessmentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetChangeLogsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>controlSetId?</code> | <code>string</code> | The unique identifier for the control set. |
| <code>controlId?</code> | <code>string</code> | The unique identifier for the control. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getChangeLogs(request)`

- **OnSuccess**: <code>[GetChangeLogsResponse](src/models/get-change-logs-response.ts)</code>
- **OnError**: throws <code>[Operations.GetChangeLogsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getChangeLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetChangeLogsResponse, Operations.GetChangeLogsError&gt;</code>, with `result.value` of type <code>[GetChangeLogsResponse](src/models/get-change-logs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidenceFileUploadUrl(request: Operations.GetEvidenceFileUploadUrlRequest, options?: RequestOptions): ApiPromise&lt;GetEvidenceFileUploadUrlResponse, Operations.GetEvidenceFileUploadUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a presigned Amazon S3 URL that can be used to upload a file as manual evidence. For instructions on how to use this operation, see Upload a file from your browser in the Audit Manager User Guide. The following restrictions apply to this operation: Maximum size of an individual evidence file: 100 MB Number of daily manual evidence uploads per control: 100 Supported file formats: See Supported file types for manual evidence in the Audit Manager User Guide For more information about Audit Manager service restrictions, see Quotas and restrictions for Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getEvidenceFileUploadUrl({ fileName: "some example string" });
  // TODO: Handle 'response' of type GetEvidenceFileUploadUrlResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEvidenceFileUploadUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEvidenceFileUploadUrl({ fileName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceFileUploadUrlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileName</code> | <code>string</code> | The file that you want to upload. For a list of supported file formats, see Supported file types for manual evidence in the Audit Manager User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEvidenceFileUploadUrl(request)`

- **OnSuccess**: <code>[GetEvidenceFileUploadUrlResponse](src/models/get-evidence-file-upload-url-response.ts)</code>
- **OnError**: throws <code>[Operations.GetEvidenceFileUploadUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEvidenceFileUploadUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceFileUploadUrlResponse, Operations.GetEvidenceFileUploadUrlError&gt;</code>, with `result.value` of type <code>[GetEvidenceFileUploadUrlResponse](src/models/get-evidence-file-upload-url-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidenceFolder(request: Operations.GetEvidenceFolderRequest, options?: RequestOptions): ApiPromise&lt;GetEvidenceFolderResponse, Operations.GetEvidenceFolderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an evidence folder from a specified assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getEvidenceFolder({
    assessmentId: "some example string",
    controlSetId: "some example string",
    evidenceFolderId: "some example string",
  });
  // TODO: Handle 'response' of type GetEvidenceFolderResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEvidenceFolderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEvidenceFolder({
    assessmentId: "some example string",
    controlSetId: "some example string",
    evidenceFolderId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceFolderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The unique identifier for the control set. |
| <code>evidenceFolderId</code> | <code>string</code> | The unique identifier for the folder that the evidence is stored in. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEvidenceFolder(request)`

- **OnSuccess**: <code>[GetEvidenceFolderResponse](src/models/get-evidence-folder-response.ts)</code>
- **OnError**: throws <code>[Operations.GetEvidenceFolderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEvidenceFolder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceFolderResponse, Operations.GetEvidenceFolderError&gt;</code>, with `result.value` of type <code>[GetEvidenceFolderResponse](src/models/get-evidence-folder-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidenceFoldersByAssessment(request: Operations.GetEvidenceFoldersByAssessmentRequest, options?: RequestOptions): ApiPromise&lt;GetEvidenceFoldersByAssessmentResponse, Operations.GetEvidenceFoldersByAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the evidence folders from a specified assessment in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getEvidenceFoldersByAssessment({
    assessmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetEvidenceFoldersByAssessmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEvidenceFoldersByAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEvidenceFoldersByAssessment({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceFoldersByAssessmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEvidenceFoldersByAssessment(request)`

- **OnSuccess**: <code>[GetEvidenceFoldersByAssessmentResponse](src/models/get-evidence-folders-by-assessment-response.ts)</code>
- **OnError**: throws <code>[Operations.GetEvidenceFoldersByAssessmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEvidenceFoldersByAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceFoldersByAssessmentResponse, Operations.GetEvidenceFoldersByAssessmentError&gt;</code>, with `result.value` of type <code>[GetEvidenceFoldersByAssessmentResponse](src/models/get-evidence-folders-by-assessment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEvidenceFoldersByAssessmentControl2(request: Operations.GetEvidenceFoldersByAssessmentControl2Request, options?: RequestOptions): ApiPromise&lt;GetEvidenceFoldersByAssessmentControlResponse, Operations.GetEvidenceFoldersByAssessmentControl2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of evidence folders that are associated with a specified control in an Audit Manager assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getEvidenceFoldersByAssessmentControl2({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  });
  // TODO: Handle 'response' of type GetEvidenceFoldersByAssessmentControlResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEvidenceFoldersByAssessmentControl2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEvidenceFoldersByAssessmentControl2({
    assessmentId: "some example string",
    controlSetId: "some example string",
    controlId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEvidenceFoldersByAssessmentControlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The identifier for the control set. |
| <code>controlId</code> | <code>string</code> | The identifier for the control. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEvidenceFoldersByAssessmentControl2(request)`

- **OnSuccess**: <code>[GetEvidenceFoldersByAssessmentControlResponse](src/models/get-evidence-folders-by-assessment-control-response.ts)</code>
- **OnError**: throws <code>[Operations.GetEvidenceFoldersByAssessmentControl2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEvidenceFoldersByAssessmentControl2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEvidenceFoldersByAssessmentControlResponse, Operations.GetEvidenceFoldersByAssessmentControl2Error&gt;</code>, with `result.value` of type <code>[GetEvidenceFoldersByAssessmentControlResponse](src/models/get-evidence-folders-by-assessment-control-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServicesInScope(options?: RequestOptions): ApiPromise&lt;GetServicesInScopeResponse, Operations.GetServicesInScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of the Amazon Web Services services from which Audit Manager can collect evidence. Audit Manager defines which Amazon Web Services services are in scope for an assessment. Audit Manager infers this scope by examining the assessment’s controls and their data sources, and then mapping this information to one or more of the corresponding Amazon Web Services services that are in this list. For information about why it's no longer possible to specify services in scope manually, see I can't edit the services in scope for my assessment in the Troubleshooting section of the Audit Manager user guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getServicesInScope();
  // TODO: Handle 'response' of type GetServicesInScopeResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetServicesInScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getServicesInScope().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetServicesInScopeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getServicesInScope()`

- **OnSuccess**: <code>[GetServicesInScopeResponse](src/models/get-services-in-scope-response.ts)</code>
- **OnError**: throws <code>[Operations.GetServicesInScopeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getServicesInScope().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetServicesInScopeResponse, Operations.GetServicesInScopeError&gt;</code>, with `result.value` of type <code>[GetServicesInScopeResponse](src/models/get-services-in-scope-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listKeywordsForDataSource(request: Operations.ListKeywordsForDataSourceRequest, options?: RequestOptions): ApiPromise&lt;ListKeywordsForDataSourceResponse, Operations.ListKeywordsForDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of keywords that are pre-mapped to the specified control data source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listKeywordsForDataSource({ source: Source.AwsCloudtrail });
  // TODO: Handle 'response' of type ListKeywordsForDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListKeywordsForDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listKeywordsForDataSource({ source: Source.AwsCloudtrail })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListKeywordsForDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>source</code> | <code>[Source](src/models/source.ts)</code> | The control mapping data source that the keywords apply to. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listKeywordsForDataSource(request)`

- **OnSuccess**: <code>[ListKeywordsForDataSourceResponse](src/models/list-keywords-for-data-source-response.ts)</code>
- **OnError**: throws <code>[Operations.ListKeywordsForDataSourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listKeywordsForDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListKeywordsForDataSourceResponse, Operations.ListKeywordsForDataSourceError&gt;</code>, with `result.value` of type <code>[ListKeywordsForDataSourceResponse](src/models/list-keywords-for-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotifications(request?: Operations.ListNotificationsRequest, options?: RequestOptions): ApiPromise&lt;ListNotificationsResponse, Operations.ListNotificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all Audit Manager notifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listNotifications();
  // TODO: Handle 'response' of type ListNotificationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListNotificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listNotifications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNotificationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listNotifications(request)`

- **OnSuccess**: <code>[ListNotificationsResponse](src/models/list-notifications-response.ts)</code>
- **OnError**: throws <code>[Operations.ListNotificationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listNotifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNotificationsResponse, Operations.ListNotificationsError&gt;</code>, with `result.value` of type <code>[ListNotificationsResponse](src/models/list-notifications-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAssessmentFrameworkShare(request: Operations.StartAssessmentFrameworkShareRequest, options?: RequestOptions): ApiPromise&lt;StartAssessmentFrameworkShareResponse, Operations.StartAssessmentFrameworkShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a share request for a custom framework in Audit Manager. The share request specifies a recipient and notifies them that a custom framework is available. Recipients have 120 days to accept or decline the request. If no action is taken, the share request expires. When you create a share request, Audit Manager stores a snapshot of your custom framework in the US East (N. Virginia) Amazon Web Services Region. Audit Manager also stores a backup of the same snapshot in the US West (Oregon) Amazon Web Services Region. Audit Manager deletes the snapshot and the backup snapshot when one of the following events occurs: The sender revokes the share request. The recipient declines the share request. The recipient encounters an error and doesn't successfully accept the share request. The share request expires before the recipient responds to the request. When a sender resends a share request, the snapshot is replaced with an updated version that corresponds with the latest version of the custom framework. When a recipient accepts a share request, the snapshot is replicated into their Amazon Web Services account under the Amazon Web Services Region that was specified in the share request

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startAssessmentFrameworkShare({
    frameworkId: "some example string",
  });
  // TODO: Handle 'response' of type StartAssessmentFrameworkShareResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartAssessmentFrameworkShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startAssessmentFrameworkShare({ frameworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartAssessmentFrameworkShareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>frameworkId</code> | <code>string</code> | The unique identifier for the custom framework to be shared. |
| <code>body?</code> | <code>[AssessmentFrameworksShareRequestsRequest](src/models/assessment-frameworks-share-requests-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startAssessmentFrameworkShare(request)`

- **OnSuccess**: <code>[StartAssessmentFrameworkShareResponse](src/models/start-assessment-framework-share-response.ts)</code>
- **OnError**: throws <code>[Operations.StartAssessmentFrameworkShareError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startAssessmentFrameworkShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartAssessmentFrameworkShareResponse, Operations.StartAssessmentFrameworkShareError&gt;</code>, with `result.value` of type <code>[StartAssessmentFrameworkShareResponse](src/models/start-assessment-framework-share-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessmentControlSetStatus(request: Operations.UpdateAssessmentControlSetStatusRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssessmentControlSetStatusResponse, Operations.UpdateAssessmentControlSetStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of a control set in an Audit Manager assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateAssessmentControlSetStatus({
    assessmentId: "some example string",
    controlSetId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAssessmentControlSetStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAssessmentControlSetStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateAssessmentControlSetStatus({
    assessmentId: "some example string",
    controlSetId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssessmentControlSetStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>controlSetId</code> | <code>string</code> | The unique identifier for the control set. |
| <code>body?</code> | <code>[AssessmentsControlSetsStatusRequest](src/models/assessments-control-sets-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAssessmentControlSetStatus(request)`

- **OnSuccess**: <code>[UpdateAssessmentControlSetStatusResponse](src/models/update-assessment-control-set-status-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateAssessmentControlSetStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAssessmentControlSetStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssessmentControlSetStatusResponse, Operations.UpdateAssessmentControlSetStatusError&gt;</code>, with `result.value` of type <code>[UpdateAssessmentControlSetStatusResponse](src/models/update-assessment-control-set-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validateAssessmentReportIntegrity(request?: Operations.ValidateAssessmentReportIntegrityRequest, options?: RequestOptions): ApiPromise&lt;ValidateAssessmentReportIntegrityResponse, Operations.ValidateAssessmentReportIntegrityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates the integrity of an assessment report in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.validateAssessmentReportIntegrity();
  // TODO: Handle 'response' of type ValidateAssessmentReportIntegrityResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ValidateAssessmentReportIntegrityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.validateAssessmentReportIntegrity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ValidateAssessmentReportIntegrityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssessmentReportsIntegrityRequest](src/models/assessment-reports-integrity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.validateAssessmentReportIntegrity(request)`

- **OnSuccess**: <code>[ValidateAssessmentReportIntegrityResponse](src/models/validate-assessment-report-integrity-response.ts)</code>
- **OnError**: throws <code>[Operations.ValidateAssessmentReportIntegrityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.validateAssessmentReportIntegrity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ValidateAssessmentReportIntegrityResponse, Operations.ValidateAssessmentReportIntegrityError&gt;</code>, with `result.value` of type <code>[ValidateAssessmentReportIntegrityResponse](src/models/validate-assessment-report-integrity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reports

> Source: [Reports](src/resources/reports.ts)

<details>
<summary><code>createAssessmentReport(request: Reports.CreateAssessmentReportRequest, options?: RequestOptions): ApiPromise&lt;CreateAssessmentReportResponse, Reports.CreateAssessmentReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an assessment report for the specified assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.createAssessmentReport({ assessmentId: "some example string" });
  // TODO: Handle 'response' of type CreateAssessmentReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.CreateAssessmentReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports
  .createAssessmentReport({ assessmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssessmentReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The identifier for the assessment. |
| <code>body?</code> | <code>[AssessmentsReportsRequest](src/models/assessments-reports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.createAssessmentReport(request)`

- **OnSuccess**: <code>[CreateAssessmentReportResponse](src/models/create-assessment-report-response.ts)</code>
- **OnError**: throws <code>[Reports.CreateAssessmentReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.createAssessmentReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssessmentReportResponse, Reports.CreateAssessmentReportError&gt;</code>, with `result.value` of type <code>[CreateAssessmentReportResponse](src/models/create-assessment-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssessmentReport(request: Reports.DeleteAssessmentReportRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Reports.DeleteAssessmentReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an assessment report in Audit Manager. When you run the DeleteAssessmentReport operation, Audit Manager attempts to delete the following data: The specified assessment report that’s stored in your S3 bucket The associated metadata that’s stored in Audit Manager If Audit Manager can’t access the assessment report in your S3 bucket, the report isn’t deleted. In this event, the DeleteAssessmentReport operation doesn’t fail. Instead, it proceeds to delete the associated metadata only. You must then delete the assessment report from the S3 bucket yourself. This scenario happens when Audit Manager receives a 403 (Forbidden) or 404 (Not Found) error from Amazon S3. To avoid this, make sure that your S3 bucket is available, and that you configured the correct permissions for Audit Manager to delete resources in your S3 bucket. For an example permissions policy that you can use, see Assessment report destination permissions in the Audit Manager User Guide. For information about the issues that could cause a 403 (Forbidden) or 404 (Not Found) error from Amazon S3, see List of Error Codes in the Amazon Simple Storage Service API Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.deleteAssessmentReport({
    assessmentId: "some example string",
    assessmentReportId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Reports.DeleteAssessmentReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports
  .deleteAssessmentReport({ assessmentId: "some example string", assessmentReportId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assessmentId</code> | <code>string</code> | The unique identifier for the assessment. |
| <code>assessmentReportId</code> | <code>string</code> | The unique identifier for the assessment report. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.deleteAssessmentReport(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Reports.DeleteAssessmentReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.deleteAssessmentReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Reports.DeleteAssessmentReportError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentReports(request?: Reports.ListAssessmentReportsRequest, options?: RequestOptions): ApiPromise&lt;ListAssessmentReportsResponse, Reports.ListAssessmentReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of assessment reports created in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.listAssessmentReports();
  // TODO: Handle 'response' of type ListAssessmentReportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.ListAssessmentReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.listAssessmentReports().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssessmentReportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | Represents the maximum number of results on a page or for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.listAssessmentReports(request)`

- **OnSuccess**: <code>[ListAssessmentReportsResponse](src/models/list-assessment-reports-response.ts)</code>
- **OnError**: throws <code>[Reports.ListAssessmentReportsError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.listAssessmentReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssessmentReportsResponse, Reports.ListAssessmentReportsError&gt;</code>, with `result.value` of type <code>[ListAssessmentReportsResponse](src/models/list-assessment-reports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SettingsApi

> Source: [SettingsApi](src/resources/settings-api.ts)

<details>
<summary><code>getSettings(request: SettingsApi.GetSettingsRequest, options?: RequestOptions): ApiPromise&lt;GetSettingsResponse, SettingsApi.GetSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the settings for a specified Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.settingsApi.getSettings({ attribute: Attribute.All });
  // TODO: Handle 'response' of type GetSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type SettingsApi.GetSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.settingsApi.getSettings({ attribute: Attribute.All }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attribute</code> | <code>[Attribute](src/models/attribute.ts)</code> | The list of setting attribute enum values. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.settingsApi.getSettings(request)`

- **OnSuccess**: <code>[GetSettingsResponse](src/models/get-settings-response.ts)</code>
- **OnError**: throws <code>[SettingsApi.GetSettingsError](src/resources/settings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.settingsApi.getSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSettingsResponse, SettingsApi.GetSettingsError&gt;</code>, with `result.value` of type <code>[GetSettingsResponse](src/models/get-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSettings(request?: SettingsApi.UpdateSettingsRequest, options?: RequestOptions): ApiPromise&lt;UpdateSettingsResponse, SettingsApi.UpdateSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates Audit Manager settings for the current account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.settingsApi.updateSettings();
  // TODO: Handle 'response' of type UpdateSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type SettingsApi.UpdateSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.settingsApi.updateSettings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SettingsRequest](src/models/settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.settingsApi.updateSettings(request)`

- **OnSuccess**: <code>[UpdateSettingsResponse](src/models/update-settings-response.ts)</code>
- **OnError**: throws <code>[SettingsApi.UpdateSettingsError](src/resources/settings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.settingsApi.updateSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSettingsResponse, SettingsApi.UpdateSettingsError&gt;</code>, with `result.value` of type <code>[UpdateSettingsResponse](src/models/update-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tags for the specified resource in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags the specified resource in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from a resource in Audit Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the specified resource. |
| <code>tagKeys</code> | <code>string[]</code> | The name or key of the tag. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuditManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

