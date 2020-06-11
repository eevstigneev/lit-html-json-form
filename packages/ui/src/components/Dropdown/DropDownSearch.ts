import {html} from "haunted";
import {guard} from "lit-html/directives/guard";
import { IDropdownContainerProps } from '../shared/dropdown'

const DropDownSearch = (props:IDropdownContainerProps) => {
  const {
    onSearch,
    searchMatch,
    onShowMenu,
    isVisible,
  } = props;

  const onSearchInput = (e:Event) => {
    e.preventDefault();
    const target = e.target as HTMLInputElement;
    if (! isVisible) { onShowMenu() }
    Promise.resolve(target.value).then(onSearch);
  };

  const onSearchFocus = (e: Event) => {
    Promise.resolve().then(onShowMenu);
  };

  return guard([searchMatch, isVisible], () => {
    return html`
      <input
          @input=${onSearchInput}
          @focus=${onSearchFocus}
          aria-autocomplete="list"
          autocomplete="off"
          class="search"
          tabindex="1"
          type="text"
          .value="${searchMatch}"
        />
    `;
  });
};

export default DropDownSearch;
