// import Ajv from 'ajv';
import {TemplateResult} from 'lit-html/lib/template-result';
import {JSONSchema7, JSONSchema7TypeName} from "json-schema";

type JSONSchemaEnumNames = {
  enumNames?: (string | number)[]
}
/** Missing 'enumNames' for unknown reason */
export type JSONSchema = JSONSchema7 & JSONSchemaEnumNames;
export type JSONSchemaDefinition = JSONSchema | boolean;
export type JSONSchemaTypeName = JSONSchema7TypeName;
export type SchemaTypes = JSONSchemaTypeName | undefined;

export type MiddlewarePropNext = ((props: unknown) => TemplateResult | null) | null;
export type MiddlewareProps<P = {}> = P & { next: MiddlewarePropNext }
export interface ComponentType<P = {}> {
  (props: MiddlewareProps<P>): TemplateResult | null
}
export type SchemaLocalRefPath = (string | number)[];
export interface SchemaLocalRef {
  schema: JSONSchemaDefinition;
  path: SchemaLocalRefPath;
}

export interface FormMiddlewareProps<FP = {}> extends MiddlewareProps {
  schema: JSONSchemaDefinition;
  parent: FormMiddlewareProps | null;
  data: unknown;
  onChange: Function;
  schemaPath: (string | number)[];
  dataPath: (string | number)[];
  MiddlewareComponent: ComponentType<FormMiddlewareProps>;
  formProps: FormProps & FP;
  localRefs?: { [key: string]: SchemaLocalRef };
  // errors?: ErrorObject[];
  extraProps?: unknown;
  onSubmit?: (data: unknown) => void;
}

export interface FormProps {
  schema: JSONSchema;
  middlewares: ComponentType<FormMiddlewareProps> | ComponentType<FormMiddlewareProps>[];
  data?: unknown;
  onChange?: (data: unknown) => void;
}

// export type ErrorObject = Ajv.ErrorObject;

// const ajv = new Ajv({
//   errorDataPath: 'property',
//   allErrors: true,
//   multipleOfPrecision: 8,
//   schemaId: 'auto',
//   unknownFormats: 'ignore',
// });

// export function validate(schema: JSONSchema7, data: any) {
//   ajv.validate(schema, data);
//   return ajv.errors;
// }


export const emptyFn = () => {};
export const nullFn = () => null;
