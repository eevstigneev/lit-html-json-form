import compose from "../compose";
import { emptyFn, FormProps, TemplateResult} from "../shared";


export const FormCore = (props: FormProps):TemplateResult | null => {
  const {
    schema = {},
    data = {},
    middlewares = [],
    onChange = emptyFn
  } = props;
  if (!middlewares.length || !Object.keys(schema).length) return null;
  // TODO: cache for next line
  const Composed = Array.isArray(middlewares) ? compose(middlewares) : middlewares;

  return Composed({
    schema,
    onChange,
    data,
    schemaPath: [],
    dataPath: [],
    parent: null,
    next: null,
    MiddlewareComponent: Composed,
    formProps: props
  });
};

export default FormCore;
