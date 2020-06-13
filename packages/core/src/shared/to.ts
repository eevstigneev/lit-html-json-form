import {JSONSchema, SchemaLocalRefPath} from "./index";

export function toJSONSchemaPath(dataPath: SchemaLocalRefPath): string {
  return dataPath.map((key) => (typeof key === 'number' ? `[${key}]` : '.' + key)).join('');
}

export function toConstant(schema: JSONSchema) {
  if (Array.isArray(schema.enum) && schema.enum.length === 1) {
    return schema.enum[0];
  } else if (schema.hasOwnProperty("const")) {
    return schema.const;
  } else {
    throw new Error("schema cannot be inferred as a constant");
  }
}
