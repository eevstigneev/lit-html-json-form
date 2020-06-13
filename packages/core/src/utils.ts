import { getSchemaByPointer  } from './json-schema-traverse';
import { SchemaLocalRef, JSONSchema} from './shared';
import {isObject} from "./shared/is";

export function retrieveSchema(schema:JSONSchema, rootSchema = {}, formData = {}) {
  if (!isObject(schema)) {
    return {};
  }
  if ("allOf" in schema) {
    console.warn("unsupported subschemas allOf:\n");
  }
  return schema;
}

function resolveSchemaRef(
  rootSchema: JSONSchema,
  refs: { [key: string]: SchemaLocalRef },
  ref: string
): SchemaLocalRef | null {
  const stack: string[] = [];
  let result: SchemaLocalRef | null = null;
  let _ref: string = ref;
  while (!stack.includes(_ref)) {
    if (ref.startsWith('#/')) {
      result = getSchemaByPointer(rootSchema, ref);
    } else if (ref.startsWith('#')) {
      result = refs[ref];
    }
    if (!result) return null;
    if (typeof result.schema !== 'object' || !result.schema.$ref) {
      return result;
    }
    stack.push(_ref);
    _ref = result.schema.$ref;
    result = null;
  }
  return null;
}
