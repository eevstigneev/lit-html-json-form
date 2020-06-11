import {repeat} from "lit-html/directives/repeat";
import {FormMiddlewareProps, nullFn} from "../../shared";
import {isSchemaType} from "../../utils";

export default (props: FormMiddlewareProps) => {
  const { schema, schemaPath, dataPath, onChange, MiddlewareComponent, next } = props;
  if (typeof schema === 'boolean' || !isSchemaType(schema, 'object')) {
    return next && next(props) || null;
  }
  const data: any = (typeof props.data === 'object' && props.data) || {};
  const properties = schema.properties;
  if (!properties) return next && next(props) || null;
  console.log(data);
  return repeat(
    Object.entries(properties),
    ([key]) => key,
    ([key, prop]) => {
      return MiddlewareComponent({
        ...props,
        schema: prop,
        data: Object.hasOwnProperty.call(data, key) ? data[key] : undefined,
        onChange: (value: unknown) => onChange({ ...data, [key]: value }),
        schemaPath:[...schemaPath, 'properties', key],
        dataPath:[...dataPath, key],
        parent: props,
        next: nullFn
      });
  });
}
