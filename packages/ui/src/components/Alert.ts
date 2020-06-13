import {html, TemplateResult} from 'lit-html';

interface IAlertProps {
  title?: string,
  description?: string,
  type?: string,
  showIcon?: boolean
}

function Alert(
  {
    title = '',
    description = '',
    type = 'info',
    showIcon = false
  }: IAlertProps
):TemplateResult {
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
