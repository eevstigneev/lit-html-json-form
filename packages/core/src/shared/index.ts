// import Ajv from 'ajv';
import {TemplateResult} from 'lit-html/lib/template-result';
import {JSONSchema7, JSONSchema7Definition, JSONSchema7TypeName} from "json-schema";

export { TemplateResult, JSONSchema7, JSONSchema7Definition };
export type SchemaTypes = JSONSchema7TypeName | undefined;
export type SchemaItemAny = {
  title?: string,
  type: SchemaTypes | SchemaTypes[],
}

export type MiddlewarePropNext = ((props: unknown) => TemplateResult | null) | null;
export type MiddlewareProps<P = {}> = P & { next: MiddlewarePropNext }
export interface ComponentType<P = {}> {
  (props: MiddlewareProps<P>): TemplateResult | null
}

export interface SchemaLocalRef {
  schema: JSONSchema7Definition;
  path: (string | number)[];
}

export interface FormMiddlewareProps<FP = {}> extends MiddlewareProps {
  schema: JSONSchema7Definition;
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
  schema: JSONSchema7;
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
