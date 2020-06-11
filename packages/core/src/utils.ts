import { getSchemaByPointer  } from './json-schema-traverse';
import { SchemaLocalRef, FormMiddlewareProps, JSONSchema7, SchemaTypes } from './shared';

export function toJSONSchemaPath(dataPath: (string | number)[]): string {
  return dataPath.map((key) => (typeof key === 'number' ? `[${key}]` : '.' + key)).join('');
}

export function isSchemaType(schema: JSONSchema7, type: SchemaTypes[] | SchemaTypes): Boolean {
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

function resolveSchemaRef(
  rootSchema: JSONSchema7,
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
      const id = ref;
      result = refs[id];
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
