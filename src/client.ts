import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Account } from "./resources/account.js";
import { Assessmentframeworksharerequests } from "./resources/assessmentframeworksharerequests.js";
import { Assessments } from "./resources/assessments.js";
import { Controls } from "./resources/controls.js";
import { Delegations } from "./resources/delegations.js";
import { EvidenceApi } from "./resources/evidence-api.js";
import { Frameworks } from "./resources/frameworks.js";
import { InsightsApi } from "./resources/insights-api.js";
import { Operations } from "./resources/operations.js";
import { Reports } from "./resources/reports.js";
import { SettingsApi } from "./resources/settings-api.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Audit Manager. 6 operation(s).
 */
export class AmazonAuditManagerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #account?: Account;
  #assessmentframeworksharerequests?: Assessmentframeworksharerequests;
  #assessments?: Assessments;
  #controls?: Controls;
  #delegations?: Delegations;
  #evidenceApi?: EvidenceApi;
  #frameworks?: Frameworks;
  #insightsApi?: InsightsApi;
  #operations?: Operations;
  #reports?: Reports;
  #settingsApi?: SettingsApi;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_AUDIT_MANAGER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonAuditManagerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get account(): Account {
    return (this.#account ??= new Account(this.#rawClient, this.#servers, this.#auth));
  }

  get assessmentframeworksharerequests(): Assessmentframeworksharerequests {
    return (this.#assessmentframeworksharerequests ??= new Assessmentframeworksharerequests(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get assessments(): Assessments {
    return (this.#assessments ??= new Assessments(this.#rawClient, this.#servers, this.#auth));
  }

  get controls(): Controls {
    return (this.#controls ??= new Controls(this.#rawClient, this.#servers, this.#auth));
  }

  get delegations(): Delegations {
    return (this.#delegations ??= new Delegations(this.#rawClient, this.#servers, this.#auth));
  }

  get evidenceApi(): EvidenceApi {
    return (this.#evidenceApi ??= new EvidenceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get frameworks(): Frameworks {
    return (this.#frameworks ??= new Frameworks(this.#rawClient, this.#servers, this.#auth));
  }

  get insightsApi(): InsightsApi {
    return (this.#insightsApi ??= new InsightsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get reports(): Reports {
    return (this.#reports ??= new Reports(this.#rawClient, this.#servers, this.#auth));
  }

  get settingsApi(): SettingsApi {
    return (this.#settingsApi ??= new SettingsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
