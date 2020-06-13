import {repeat} from "lit-html/directives/repeat";
import {FormMiddlewareProps, nullFn} from '../../shared';
import {isSchemaType} from "../../shared/is";

export default (props: FormMiddlewareProps) => {
  const { schema, schemaPath, dataPath, onChange, MiddlewareComponent, next } = props;
  if (typeof schema === 'boolean' || ! isSchemaType(schema, 'array') || !schema.items || !Array.isArray(schema.items)) {
    return next && next(props) || null;
  }
  const data: unknown[] = (Array.isArray(props.data) && props.data) || [];
  const items = schema.items;
  return repeat(items, (item, index) => {
    return MiddlewareComponent({
      ...props,
      schema: items[index],
      data: item,
      onChange: (value: unknown) => onChange([...data.slice(0, +index), value, ...data.slice(+index + 1)]),
      schemaPath: [...schemaPath, 'items', index],
      dataPath: [...dataPath, index],
      parent: props,
      next: nullFn
    });
  })
}
