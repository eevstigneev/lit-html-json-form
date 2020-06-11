import {html, useEffect, useRef, useState, virtual} from "haunted";
import {classMap} from "lit-html/directives/class-map";
import {guard} from "lit-html/directives/guard";
import {getRef} from '../shared/lit-directives/getRef';
import {IVirtual, IDropdownProps} from '../shared/dropdown'

import DropDownSearch from "./DropDownSearch";
import DropDownBadges from "./DropDownBadges";
import DropDownList from "./DropDownList";

const DropDownContainer = (virtual as IVirtual)<IDropdownProps>((props) => {
  const {
    multiple = false,
    fluid = true,
    search = true,
    isLoading = false,
    selected,
    searchMatch = '',
    placeholder,
    options = {},
  } = props;
  const boxRef = useRef(null);
  const [isVisible, setVisible] = useState(false);
  const onShowMenu = () => setVisible(true);
  const onHideMenu = () => setVisible(false);

  useEffect(()=> {
    const outsideClick = (e:Event) => {
      const $target: EventTarget | null = e.target;
      const $holder: Node | null = boxRef.current;
      let isOutsideClick = false;
      if ($holder && $target) {
        // @ts-ignore
        isOutsideClick = !$holder.contains($target);
      }
      if (isOutsideClick) { onHideMenu(); }
    };
    document.addEventListener('click', outsideClick);
    return () => document.removeEventListener('click', outsideClick);
  }, []);

  const newProps = {
    ...props,
    onShowMenu,
    onHideMenu,
    isVisible,
    multiple,
    fluid,
    search,
    isLoading,
    selected,
  };

  const containerClasses = classMap({
    ui: true,
    selection: true,
    dropdown: true,
    active: isVisible,
    loading: isLoading,
    visible: isVisible,
    multiple,
    fluid,
    search,
  });
  const isFiltered = !!searchMatch.length;
  const textBoxClasses = classMap({
    default: !selected.length,
    text: true,
    filtered: isFiltered
  });

  let titleValue = "";
  if (selected && typeof selected === 'string') { // not multiple
    titleValue = options[selected]
      && typeof options[selected] === 'object'
        ? options[selected].title
        : '';
  }

  const TextBox = guard([titleValue, isFiltered], () => {
    return html`
        <div class="${textBoxClasses}" role="alert" aria-live="polite" aria-atomic="true">
            ${titleValue || placeholder}
        </div>
    `;
  });

  return html`
    <div class="${containerClasses}" ref=${getRef(boxRef)}>
      ${multiple ? DropDownBadges(newProps) : ''}
      <label>
        ${search ? DropDownSearch(newProps) : ''}
        ${TextBox}
      </label>
      ${DropDownList(newProps)}
    </div>
  `;
});

export default DropDownContainer;
