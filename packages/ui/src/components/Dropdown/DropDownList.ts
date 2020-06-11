import {html} from "lit-html";
import {guard} from "lit-html/directives/guard";
import {repeat} from "lit-html/directives/repeat";
import {classMap} from "lit-html/directives/class-map";
import { IDropdownContainerProps } from '../shared/dropdown'

const DropDownList = (props: IDropdownContainerProps) => {
  const {
    selected = '',
    onSelected,
    isVisible = false,
    onHideMenu,
    options = {},
  } = props;
  const isEmpty = !Object.keys(options).length;

  const onClickItem = (id: string) => (e: Event) => {
      onHideMenu();
      onSelected(id)(e);
  };

  const List = guard([options, selected], () => {
    return repeat(
      Object.entries(options),
      arr => arr[0],
      ([_, o]) => {
        const {id, title, hidden} = o;
        const isSelected = Array.isArray(selected)
          ? selected.indexOf(id) !== -1
          : id === selected;

        const classes = classMap({
          item: true,
          active: isSelected,
          selected: isSelected,
          hidden,
        });

        return html`
          <li class="${classes}" @click=${onClickItem(id)} role="option">
            ${title}
          </li>
        `;
      }
    )
  });

  const ulClasses = classMap({
    menu: true,
    transition: true,
    visible: isVisible
  });

  const ListIsEmpty = guard([isEmpty], () => {
    if (!isEmpty) return null;
    return html`<li class="message">Совпадений не найдено</li>`
  });

  return html`
    <i aria-hidden="true" class="dropdown icon"></i>
    <ul class="${ulClasses}">
        ${List}
        ${ListIsEmpty}
    </ul>
  `;
};

export default DropDownList
