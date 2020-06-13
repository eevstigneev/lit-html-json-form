import {FormMiddlewareProps} from "../../shared";
import {isSchemaType, isMultiSelect, isFixedItems} from "../../shared/is";

import FixedArrayMw from './fixed';

export default (props: FormMiddlewareProps) => {
  const { schema, schemaPath, dataPath, onChange, MiddlewareComponent, next } = props;
  if (typeof schema === 'boolean' || ! isSchemaType(schema, 'array') || !schema.items) {
    return next && next(props) || null;
  }

  if (isFixedItems(schema)) {
    return FixedArrayMw(props);
  }
  if (isMultiSelect(schema)) {

  }

}
