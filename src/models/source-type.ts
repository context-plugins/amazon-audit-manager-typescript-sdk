import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies which type of data source is used to collect evidence. The source can be an individual
 * data source type, such as AWS_Cloudtrail, AWS_Config, AWS_Security_Hub, AWS_API_Call, or MANUAL.
 * The source can also be a managed grouping of data sources, such as a Core_Control or a
 * Common_Control.
 */
export const SourceType = {
  AwsCloudtrail: "AWS_Cloudtrail",
  AwsConfig: "AWS_Config",
  AwsSecurityHub: "AWS_Security_Hub",
  AwsApiCall: "AWS_API_Call",
  Manual: "MANUAL",
  CommonControl: "Common_Control",
  CoreControl: "Core_Control",
} as const;
export type SourceType = (typeof SourceType)[keyof typeof SourceType] | (string & {});

export const sourceTypeSchema: EnumSchema<SourceType> = s.enumOf<SourceType>(SourceType);
