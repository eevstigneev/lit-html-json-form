import {FormMiddlewareProps} from "../../shared";
import {isMultiSelect} from "../../shared/is";

export default (props: FormMiddlewareProps) => {
  const { schema, schemaPath, dataPath, onChange, MiddlewareComponent, next } = props;
  if (typeof schema === 'boolean' || !isMultiSelect(schema)) {
    return next && next(props) || null;
  }
  const items = schema.items;
}
