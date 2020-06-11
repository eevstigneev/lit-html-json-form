import {guard} from "lit-html/directives/guard";
import {repeat} from "lit-html/directives/repeat";
import {html} from "lit-html";
import { IDropdownContainerProps } from '../shared/dropdown'

const DropDownBadges = (props:IDropdownContainerProps) => {
  const {
    selected = [],
    options = {},
    onSelected,
  } = props;
  return guard([selected], () => {
    return repeat(selected, id=>id, id=> {
      const item = options[id];
      return html`
         <a role="option" class="ui label" @click=${onSelected(item.id)}>
             ${item.title}<i aria-hidden="true" class="delete icon"></i>
        </a>
      `;
    });
  });
};

export default DropDownBadges;
