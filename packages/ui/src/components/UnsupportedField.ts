import {html} from "lit-html";
import {toJSONSchemaPath} from "@lhjf/core/src/shared/to";

import Alert from "./Alert";

type TSchemaPath = (string | number)[]
interface IUnsupportedField {
  schemaPath: TSchemaPath
}

export function UnsupportedField(
  {
    schemaPath
  }: IUnsupportedField
) {
  const title = `schema not supported, location ${toJSONSchemaPath(schemaPath)}`;
  const props = {
    title,
    type: 'error',
    showIcon: true
  };
  return html`${Alert(props)}`;
}
