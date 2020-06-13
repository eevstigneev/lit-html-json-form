import {JSONSchema, JSONSchemaDefinition, FormMiddlewareProps, SchemaTypes} from "./index";
import {retrieveSchema} from "../utils";

export function isSchemaType(schema: JSONSchema, type: SchemaTypes[] | SchemaTypes): boolean {
  const schemaType: SchemaTypes[] = Array.isArray(schema.type) ? schema.type : [schema.type];
  return Array.isArray(type)
    ? type.some(t => schemaType.indexOf(t) !== -1)
    : schemaType.indexOf(type) !== -1;
}

export function isRequired({ parent, dataPath }: FormMiddlewareProps): boolean {
  const field = dataPath[dataPath.length - 1];
  return !!(
    parent &&
    typeof parent.schema !== 'boolean' &&
    parent.schema.required &&
    typeof field === 'string' &&
    parent.schema.required.includes(field)
  );
}

/**
 * This function checks if the given schema matches a single
 * constant value.
 */
export function isConstant(schema: JSONSchemaDefinition):boolean {
  if (typeof schema === "boolean") { return false; }
  return (
    (Array.isArray(schema.enum) && schema.enum.length === 1)
    || schema.hasOwnProperty("const")
  );
}

export function isSelect(_schema:JSONSchema, rootSchema = {}): boolean {
  const schema = retrieveSchema(_schema, rootSchema);
  const altSchemas: JSONSchemaDefinition[] | undefined = schema.oneOf || schema.anyOf;
  if (Array.isArray(schema.enum)) {
    return true;
  } else if (Array.isArray(altSchemas)) {
    return altSchemas.every(altSchemas => isConstant(altSchemas));
  }
  return false;
}

export function isMultiSelect(schema: JSONSchema, rootSchema = {}):boolean {
  if (!schema.uniqueItems || !schema.items) {
    return false;
  }
  // @ts-ignore
  return isSelect(schema.items, rootSchema);
}

export function isFixedItems(schema: JSONSchema):boolean {
  return (
    Array.isArray(schema.items) &&
    schema.items.length > 0 &&
    schema.items.every(item => isObject(item))
  );
}

export function isFilesArray(schema:JSONSchema, ui: { [x: string]: string; }, rootSchema = {}) {
  if (ui["widget"] === "files") {
    return true;
  } else if (schema.items) {
    // @ts-ignore
    const itemsSchema = retrieveSchema(schema.items, rootSchema);
    return itemsSchema.type === "string" && itemsSchema.format === "data-url";
  }
  return false;
}

export function isObject(thing: unknown):Boolean {
  if (typeof File !== "undefined" && thing instanceof File) {
    return false;
  }
  return typeof thing === "object" && thing !== null && !Array.isArray(thing);
}
