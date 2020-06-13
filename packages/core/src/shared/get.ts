import {JSONSchema} from "./index";
import {toConstant} from "./to";

export function getOptionList(schema: JSONSchema) {
  const altSchemas = schema.oneOf || schema.anyOf;
  if (schema.enum) {
    return schema.enum.map((id, i) => {
      const title = (schema.enumNames && schema.enumNames[i]) || String(id);
      return { id, title};
    });
  } else if (altSchemas) {
    return altSchemas.map((schema, i) => {
      if (typeof schema === "boolean") { return schema; }
      const id = toConstant(schema);
      const title = schema.title || String(id);
      return { id, title };
    });
  }
}
// In the case where we have to implicitly create a schema, it is useful to know what type to use
//  based on the data we are defining
export const getGuessType = function guessType(value: unknown) {
  if (Array.isArray(value)) {
    return "array";
  } else if (typeof value === "string") {
    return "string";
  } else if (value == null) {
    return "null";
  } else if (typeof value === "boolean") {
    return "boolean";
  } else if (!isNaN(<number>value)) {
    return "number";
  } else if (typeof value === "object") {
    return "object";
  }
  // Default to string if we can't figure it out
  return "string";
};

/* Gets the type of a given schema. */
export function getSchemaType(schema:JSONSchema) {
  let { type } = schema;

  if (!type && schema.const) {
    return getGuessType(schema.const);
  }

  if (!type && schema.enum) {
    return "string";
  }

  if (!type && (schema.properties || schema.additionalProperties)) {
    return "object";
  }

  if (type instanceof Array && type.length === 2 && type.includes("null")) {
    return type.find(type => type !== "null");
  }

  return type;
}
