import {html} from "lit-html";
import {repeat} from "lit-html/directives/repeat";

import Alert from "./Alert";

type TError =  { dataPath: string, message: string };
interface IErrorListProps {
  errors: TError[] | undefined
}

export function ErrorList(props:IErrorListProps) {
  const { errors } = props;
  const defaultProps = {
    type: "error",
    showIcon: true
  };
  if (!errors || !errors.length) { return null; }
  return repeat(errors, error => html`${Alert({...defaultProps, title: `${error.dataPath} ${error.message}`})}`);
}
