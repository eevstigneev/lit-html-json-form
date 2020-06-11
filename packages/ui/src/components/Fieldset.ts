import {html} from 'lit-html';
import {guard} from "lit-html/directives/guard";
import {TemplatePart} from "lit-html/lib/template";
import {repeat} from "lit-html/directives/repeat";

interface IFieldsetProps {
  title?: string,
  description?: string,
  children?: TemplatePart[]
}

export const Fieldset = (
  {
    title,
    description,
    children = []
  }: IFieldsetProps
) => {

  const Title = guard(
    [title],
    () => description ? html`<legend>{title}</legend>` : null,
  );

  const Description = guard(
    [description],
    () => description ? html`<small class="form-text text-muted">${description}</small>` : null,
  );
  return html`
    <fieldset>
        ${Title}
        ${Description}
        ${children}
    </fieldset>
  `;
};
