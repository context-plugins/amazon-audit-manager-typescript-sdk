import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceFrequencySchema, type SourceFrequency } from "./source-frequency.js";
import { sourceKeywordSchema, type SourceKeyword } from "./source-keyword.js";
import { sourceSetUpOptionSchema, type SourceSetUpOption } from "./source-set-up-option.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type CreateControlMappingSource = {
  /** The name of the control mapping data source. */
  sourceName?: string;
  /**
   * The description of the data source that determines where Audit Manager collects evidence from
   * for the control.
   */
  sourceDescription?: string;
  /**
   * The setup option for the data source. This option reflects if the evidence collection method is
   * automated or manual. If you don’t provide a value for sourceSetUpOption, Audit Manager
   * automatically infers and populates the correct value based on the sourceType that you specify.
   */
  sourceSetUpOption?: SourceSetUpOption;
  /**
   * Specifies which type of data source is used to collect evidence. The source can be an
   * individual data source type, such as AWS_Cloudtrail, AWS_Config, AWS_Security_Hub,
   * AWS_API_Call, or MANUAL. The source can also be a managed grouping of data sources, such as a
   * Core_Control or a Common_Control.
   */
  sourceType?: SourceType;
  sourceKeyword?: SourceKeyword;
  /** Specifies how often evidence is collected from the control mapping source. */
  sourceFrequency?: SourceFrequency;
  /** The instructions for troubleshooting the control. */
  troubleshootingText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createControlMappingSourceSchema: Schema<CreateControlMappingSource> =
  s.object<CreateControlMappingSource>(
    {
      sourceName: s.optional(s.string()),
      sourceDescription: s.optional(s.string()),
      sourceSetUpOption: s.optional(s.lazy(() => sourceSetUpOptionSchema)),
      sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
      sourceKeyword: s.optional(s.lazy(() => sourceKeywordSchema)),
      sourceFrequency: s.optional(s.lazy(() => sourceFrequencySchema)),
      troubleshootingText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
