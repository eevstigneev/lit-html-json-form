// @ts-nocheck
import {TemplateResult} from "../../lib/shared";
import {FormMiddlewareProps} from "../shared";
import * as R from 'ramda';
import {html, useState, virtual, useCallback, useMemo, useEffect} from 'haunted';
import {repeat} from "lit-html/directives/repeat";
import {guard} from "lit-html/directives/guard";
import {classMap} from "lit-html/directives/class-map";

function getInitOptions(enums: string[], enumNames: string[], data = []) {
  return enums
    .map((id: string, i: number) => ({ id, title: enumNames[i] }))
    .filter(({ id }) => data.indexOf(id) === -1);
}

const DropDownContainer = virtual((props) => {
  const {
    multiple = false,
    fluid = true,
    search = true,
    isLoading = false,
    children,
  } = props;
  const [visible, setVisible] = useState(false);
  const onToggle = (e) => {
    if (e.target !== e.currentTarget) { return; }
    setVisible(!visible);
  };

  useEffect(()=> {
    const outsideClick = () => setVisible(false);
    document.addEventListener('click', outsideClick);
    return () => document.removeEventListener('click', outsideClick);
  }, []);

  const classes = classMap({
    ui: true,
    selection: true,
    dropdown: true,
    active: visible,
    loading: isLoading,
    visible,
    fluid,
    search,
  });

  return html`
    <div class="${classes}" @click="${onToggle}">
          ${children}
    </div>
  `
});

const DropDownSearch = virtual((props) => {
  const {
    onSearch,
  } = props;
  const [matchText, setMathText] = useState('');

  const onSearchInput = (e) => {
    const {target: {value}} = e;
    e.preventDefault();
    setMathText(value);
    Promise.resolve().then(() => onSearch(value))
  };

  const onSearchBlur = (e) => {
    e.preventDefault();
    setMatch('');
    Promise.resolve().then(() => onSearch(''))
  };

  return html`
    <input
        @input=${onSearchInput}
        @blur=${onSearchBlur}
        aria-autocomplete="list"
        autocomplete="off"
        class="search"
        tabindex="0"
        type="text"
        value="${matchText}"
      />
  `;
});

const DropDownList = virtual((props) => {
  const [options, setOptions] = useState(props.options || []);
  const {
    data: value = '',
    onSelected,
    isVisible = false,
  } = props;

  const ListOptions = guard([options, value], () => {
    if (! options.length) {
      return html`<li class="message">Совпадений не найдено</li>`
    }
    return repeat(options, o=>o.id, o=>{
      const isSelected = o.id === value;
      const classes = classMap({item: true, active: isSelected, selected: isSelected});
      return html`
        <li class="${classes}" @click=${onSelected(o.id, o.title)} role="option">
          ${opt.title}
        </li>
      `;
    })
  });

  const classes = classMap({menu: true, transition: true, visible: isVisible});

  return html`
    <ul class="${classes}">
        ${ListOptions}
    </ul>
  `;
});

const DropDownBadges = virtual((props) => {
  const {
    data: values = [],
    options,
    onSelected,
  } = props;
  const ListSelected = guard([values], () => {
    return repeat(values, v=>v, v=> {
      const item = options.filter(i=> i.id === v).shift();
      return html`
         <a role="option" class="ui label" @click=${onSelected(item.id, item.title)}>
             ${item.title}<i aria-hidden="true" class="delete icon"></i>
        </a>
      `;
    });
  });
  return ListSelected;
});

export const Dropdown = virtual((props) => {
  const {
    multiple = false,
    search = true,
    minCharacters = 1,
    placeholder = 'Выберите',
    data
  } = props;
  const initValue = multiple ? [] : '';
  const [options, setOptions] = useState(props.options);
  const [selected, setSelected] = useState(data || initValue);
  const [isLoading, setLoading] = useState(false);
  let onSearchChange = props.onSearchChange;
  let children = [];

  if (!onSearchChange || typeof onSearchChange !== 'function') {
    onSearchChange = (text) => {
      if (!text) { return setOptions(props.options); }
      const searchText = text.toLowerCase();
      return options.filter(item => item.title.toLowerCase().indexOf(searchText) !== -1);
    }
  }

  const onSearch = async (text) => {
    setLoading(true);
    try {
      const result = await onSearchChange(text);
      setOptions(result);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
    return result;
  };

  const onSelected = (selectedId, selectedTitle) => {
    if (!multiple) { return setSelected(selectedId); }
    let newOptions = options.slice(0);
    if (selected.indexOf(selectedId) === -1) { // deselect
      newOptions = newOptions.filter(o => o.id !== selectedId);
      setSelected(selected.concat([selectedId]));
      setOptions(newOptions);
      return;
    }
    newOptions.push({id:selectedId, title: selectedTitle });
    setOptions(newOptions);
    setSelected(selected.filter(id=> id !== selectedId));
  };

  if (multiple) {
    children.push(html`${DropDownBadges({onSelected, options, values: selected})}`);
  }
  if (search) {
    children.push(html`${DropDownSearch({onSearch})}`);
  }

  children.push(html`<div class="text" role="alert" aria-live="polite" aria-atomic="true">${placeholder}</div>`);
  children.push(html`<span class="sizer"></span>`);
  children.push(html`<i aria-hidden="true" class="dropdown icon"></i>`);
  children.push(html`${DropDownList({onSelected, options, data: (multiple ? undefined : selected)})}`);

  return DropDownContainer({multiple, isLoading, children});
});

// const DropDownList = virtual(({options, data = {}, onChange}) => {
//   const [opened, setOpened] = useState(false);
//
//   const ListOptions = guard(
//     [options, data],
//     () => repeat(options, (option:TOptionItem) => {
//     const activeClassName = data && 'id' in data && data.id === data.id ? ' active' : '';
//     return html`
//         <li @click=${onChange(option.id)} role="option" class="item${activeClassName}">
//           ${option.title}
//         </li>
//       `;
//     })
//   );
//   return html`
//     <ul role="listbox" class="menu transition${opened ? ' visible' : ''}" @click=${(e)=> setOpened(!opened)}>
//         ${ListOptions}
//     </ul>
//   `
// });
//
// const MultiDropDownList = virtual(({options, data, onChange}) => {
//   const initValue = data || [];
//   const ListOptions = DropDownList({options, data: {}, onChange});
//   const ListSelected = guard(
//     [data],
//     () => repeat(data, (item) => {
//       const {id, title} = item;
//       return html`<a class="ui label" @click=${onChange(id)}>${title}<i aria-hidden="true" class="delete icon"></i></a>`;
//     })
//   );
//   return html`
//     <div role="listbox" class="ui fluid multiple selection dropdown">
//         ${ListSelected}
//         <input aria-autocomplete="list" autocomplete="off" class="search" tabindex="0" type="text" value="">
//         <span class="sizer"></span>
//         <div class="text" role="alert" aria-live="polite" aria-atomic="true"></div>
//         <i aria-hidden="true" class="dropdown icon"></i>
//         ${ListOptions}
//     </div>
//   `;
//
// });
//
//
// const Dropdown = virtual((props) => {
//   const initValue = props.data || (props.multiple ? [] : {});
//   const [options, setOptions] = useState<TOptionItem[]>(props.options);
//   const [selected, setSelected] = useState<TSelectedItem>(initValue);
//
//   const onChange = useCallback((selectedId) => (e: Event) => {
//     e.preventDefault();
//     if (!selectedId) { return; }
//     if (!Array.isArray(selected)) {
//       const selectedItem = options.filter(({id}) => (id === selectedId));
//       if (selectedItem) { setSelected(selectedItem) }
//       return;
//     }
//
//   }, [])
// });
//
//
// const DropdownList = virtual((props:IDropdownProps): TemplateResult => {
//   const initValue:(TSelectedItem) = props.data || (props.multiple ? [] : {});
//   const [options, setOptions] = useState<TOptionItem[]>(props.options);
//   const [selected, setSelected] = useState<TSelectedItem>(initValue);
//
//   const onSelected = useCallback((selectedId: string) => (e: Event) => {
//     const list:TOptionItem[] = options.slice(0);
//     const index = list.findIndex((item: TOptionItem) => item.id === selectedId);
//     if ( !Array.isArray(selected) ) {
//       return setSelected(list[index]);
//     }
//     const selectedItems = selected.slice(0);
//     const result = list.splice(index, 1).pop();
//     if (result) { selectedItems.push(result); }
//     setSelected(selectedItems);
//     setOptions(list);
//   }, [options, selected]);
//
//   const ListOptions = useMemo(() => {
//     return repeat(options, (option:TOptionItem) => {
//       const activeClassName = selected && 'id' in selected && selected.id === option.id ? ' active' : '';
//       return html`
//         <li @click=${onSelected(option.id)} role="option" class="list-group-item${activeClassName}">
//           ${option.title}
//         </li>
//       `;
//     });
//   }, [options, onSelected]);
//
//   if (!props.multiple) {
//     const title = selected && 'title' in selected && selected.title ? selected.title : '';
//     return html`
//       <div>${title}</div>
//       <ul class="list-group">${ListOptions}</ul>
//     `;
//   }
//
//   const onUnSelected = useCallback((selectedId: string) => (e: Event) => {
//     const list:TOptionItem[] = options.slice(0);
//     const selectedItems = Array.isArray(selected) ? selected.slice(0) : [];
//     const index = selectedItems.findIndex((item: TOptionItem) => (item.id === selectedId));
//     const result = selectedItems.splice(index, 1).pop();
//     if (result) { list.push(result); }
//     setSelected(selectedItems);
//     setOptions(list);
//   }, [options, selected]);
//
//
//   const ListSelected = useMemo(() => {
//     if (!Array.isArray(selected)) { return null; }
//     return repeat(selected, (selectedItem:TOptionItem) => {
//       return html`
//         <li
//           @click=${onUnSelected(selectedItem.id)}
//           role="option"
//           class="badge badge-primary"
//         >
//           <span class="badge-title">${selectedItem.title}</span>&nbsp;
//           <span class="badge-close-icon" aria-hidden="true">&times;</span>
//         </li>
//       `;
//     });
//   }, [selected, onUnSelected]);
//
//   return html`
//     <ul class="list-badges list-unstyled">
//       ${ListSelected}
//     </ul>
//     <ul class="list-group">
//       ${ListOptions}
//     </ul>
//   `;
//
// });



// const Dropdown = virtual((props) => {
//   const {options} = props;
//
//   const onClick = () => e => {};
//   const list = repeat(options, (opt)=> {
//     return html`<li @click="" role="option" class="list-group-item">${opt.title}</li>`
//   });
//
//   return html`
//     <div class="ui search selection dropdown" role="combobox">
//         <input aria-autocomplete="list" autocomplete="off" class="search" tabindex="0" type="text" value="">
//         <ul class="list-group">${list}</ul>
//     </div>`
// });
//
//
// const MultiSelect = virtual((props: ISelectProps):TemplateResult => {
//   const {schema: {enum: enums, enumNames}, data } = props;
//   const [options, setOption] = useState(enums);
//   const [values, setValues] = useState(data || []);
//   const onRemove = (value: string) => (e) => {
//     const result = values.filter(v => v !== value);
//     setValues(result);
//   };
//
//   const Banger = (id: string, title: string) => html`
//     <span @click=${onRemove(id)} class="badge badge-primary">
//         <span class="badge-title">${title}</span>&nbsp;
//         <span class="badge-close-icon" aria-hidden="true">&times;</span>
//     </span>`;
//   return repeat(values, (v, i) => {
//     const index = enums.indexOf(v);
//     return Banger(v, enumNames[index]);
//   })
// });
//
// function Select(props: ISelectProps):TemplateResult {
//   const { schema, data: value, onChange, next, extraProps } = props;
//   const isMultiSelect: boolean = Object.prototype.hasOwnProperty.call(schema, 'uniqueItems')
//     && schema.enum
//     && !!schema.enum.find((option) => !['string', 'number'].includes(typeof option));
//
//   if (isMultiSelect) {
//     return h
//   }
//
//   return html`
//     <div class="form-control">
//
//     </div>
//   `;
// }

// export default Select;
