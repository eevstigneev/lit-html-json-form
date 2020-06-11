import {IListOptions, TOption} from "../shared/dropdown";

export const matchListItems = (list: IListOptions, fnCondition: Function):IListOptions => {
  const result:IListOptions = {};
  Object.values(list).forEach((item: TOption) => {
    const { id } = item;
    result[id] = {...item };
    result[id].hidden = !fnCondition(item);
  });
  return result;
};

export const whenSearchBlocked = (prevState: string, state: string, minChars: number): boolean => {
  const isSameState = prevState === state;
  const stateLen = state.length;
  return isSameState || !stateLen && isSameState || stateLen < minChars;
};

export const onLocalSearch = (options:IListOptions) => (text: string):IListOptions => {
  const searchText = text.toLowerCase();
  const onMatchText = ({title = ''}) => {
    return !!title && title.toLowerCase().indexOf(searchText) !== -1;
  };
  return matchListItems(options, onMatchText);
};

export const prepareResult = (options: IListOptions, selected: string | string[]) => (result: IListOptions) => {
  if (!Array.isArray(selected)) { return result; }
  selected.forEach(id => {
    if (result[id]) { return; }
    result[id] = {...options[id]};
  });
  return result;
};
