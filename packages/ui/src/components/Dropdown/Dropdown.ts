import {html, useState, virtual} from "haunted";
import {IVirtual, IDropdownDefaultProps} from '../shared/dropdown'
import {matchListItems, whenSearchBlocked, onLocalSearch, prepareResult} from './helpers'

import DropDownContainer from './DropDownContainer';

export const Dropdown = (virtual as IVirtual)<IDropdownDefaultProps>((defaultProps) => {
  const {
    multiple = false,
    search = true,
    minCharacters = 2,
    placeholder = 'Выберите',
    data
  } = defaultProps;
  const initValue = data || (multiple ? [] : '');

  const [options, setOptions] = useState(defaultProps.options || {});
  const [selected, setSelected] = useState(initValue);
  const [isLoading, setLoading] = useState(false);
  const [searchMatch, setSearchMatch] = useState('');

  const useLocalSearch = !defaultProps.onSearchChange || typeof defaultProps.onSearchChange !== 'function';

  let {
    onSearchChange = onLocalSearch(options)
  } = defaultProps;

  const onSearch = (text: string) => {
    setSearchMatch(text);
    if (whenSearchBlocked(searchMatch, text, minCharacters)) {
      return;
    }
    setLoading(true);
    Promise.resolve(onSearchChange(text))
      .then(prepareResult(options, selected))
      .then(setOptions)
      .finally(() => setLoading(false));
  };

  const resetLocalSearch = () => {
    setSearchMatch('');
    if (useLocalSearch) {
      // make all items visible;
      setOptions(matchListItems(options, () => true));
    }
  };

  const onSelected = (selectedId: string) => (e: Event) => {
    resetLocalSearch();
    if (!Array.isArray(selected)) {
      // single
      return setSelected(selectedId);
    }
    // multiple
    if (selected.indexOf(selectedId) === -1) { // deselect
      return setSelected(selected.concat([selectedId]));
    }
    setSelected(selected.filter(id => id !== selectedId));
  };

  const props = {
    ...defaultProps,
    // with default
    multiple,
    search,
    minCharacters,
    placeholder,
    // from state
    isLoading,
    options,
    selected,
    searchMatch,
    // handlers
    onSearch,
    onSelected,
  };

  return html`${DropDownContainer(props)}`;
});
