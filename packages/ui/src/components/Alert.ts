import {html} from 'haunted';
import {TemplateResult} from "../../lib/shared";

interface IAlertProps {
  title: string,
  description: string,
  type: string,
}

function Alert({title, description, type}: IAlertProps):TemplateResult {
  return html`
    <div class="alert alert-${type}" role="alert">
        <div class="glyphicon glyphicon-exclamation-sign"></div>
        <div>
            <h4 class="alert-heading">${title}</h4>
            <p>${description}</p>
        </div>
    </div>
  `;
}
export default Alert;
