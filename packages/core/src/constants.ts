import { JSONSchema7Definition, JSONSchema7 } from 'json-schema';

type KeywordType = (keyof Pick<
  JSONSchema7,
  'additionalItems' | 'items' | 'contains' | 'additionalProperties' | 'propertyNames' | 'not' | 'if' | 'then' | 'else'
  >)

type ArrayKeywordType = (keyof Pick<
  JSONSchema7,
  'items' | 'allOf' | 'anyOf' | 'oneOf'
  >)

type PropKeywordType = (keyof Pick<
  JSONSchema7,
  'definitions' | 'properties' | 'patternProperties' | 'dependencies'
  >)

export const keywords: KeywordType[] = [
  'additionalItems',
  'items',
  'contains',
  'additionalProperties',
  'propertyNames',
  'not',
  'if',
  'then',
  'else',
];

export const arrayKeywords: ArrayKeywordType[] = [
  'items',
  'allOf',
  'anyOf',
  'oneOf',
];

export const propsKeywords: PropKeywordType[] = [
  'definitions',
  'properties',
  'patternProperties',
  'dependencies'
];

export { JSONSchema7Definition, JSONSchema7 }
