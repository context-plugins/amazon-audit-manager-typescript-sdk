import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The input method for the keyword. SELECT_FROM_LIST is used when mapping a data source for
 * automated evidence. When keywordInputType is SELECT_FROM_LIST, a keyword must be selected to
 * collect automated evidence. For example, this keyword can be a CloudTrail event name, a rule name
 * for Config, a Security Hub CSPM control, or the name of an Amazon Web Services API call.
 * UPLOAD_FILE and INPUT_TEXT are only used when mapping a data source for manual evidence. When
 * keywordInputType is UPLOAD_FILE, a file must be uploaded as manual evidence. When
 * keywordInputType is INPUT_TEXT, text must be entered a
 */
export const KeywordInputType = {
  SelectFromList: "SELECT_FROM_LIST",
  UploadFile: "UPLOAD_FILE",
  InputText: "INPUT_TEXT",
} as const;
export type KeywordInputType = (typeof KeywordInputType)[keyof typeof KeywordInputType] | (string & {});

export const keywordInputTypeSchema: EnumSchema<KeywordInputType> =
  s.enumOf<KeywordInputType>(KeywordInputType);
