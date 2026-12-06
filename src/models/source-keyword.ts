import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keywordInputTypeSchema, type KeywordInputType } from "./keyword-input-type.js";

export type SourceKeyword = {
  /**
   * The input method for the keyword. SELECT_FROM_LIST is used when mapping a data source for
   * automated evidence. When keywordInputType is SELECT_FROM_LIST, a keyword must be selected to
   * collect automated evidence. For example, this keyword can be a CloudTrail event name, a rule
   * name for Config, a Security Hub CSPM control, or the name of an Amazon Web Services API call.
   * UPLOAD_FILE and INPUT_TEXT are only used when mapping a data source for manual evidence. When
   * keywordInputType is UPLOAD_FILE, a file must be uploaded as manual evidence. When
   * keywordInputType is INPUT_TEXT, text must be entered a
   */
  keywordInputType?: KeywordInputType;
  /**
   * The value of the keyword that's used when mapping a control data source. For example, this can
   * be a CloudTrail event name, a rule name for Config, a Security Hub CSPM control, or the name of
   * an Amazon Web Services API call. If you’re mapping a data source to a rule in Config, the
   * keywordValue that you specify depends on the type of rule: For managed rules, you can use the
   * rule identifier as the keywordValue. You can find the rule identifier from the list of Config
   * managed rules. For some rules, the rule identifier is different from the rule name. For
   * example, the rule name restricted-ssh has t
   */
  keywordValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceKeywordSchema: Schema<SourceKeyword> = s.object<SourceKeyword>(
  {
    keywordInputType: s.optional(s.lazy(() => keywordInputTypeSchema)),
    keywordValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
