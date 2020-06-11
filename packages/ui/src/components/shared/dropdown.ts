import {NodePart} from "lit-html";

export interface IViRender<T> {
  (this: NodePart, props: T): void;
}

export interface IVirtual {
  <T>(renderer: IViRender<T>): (...args: unknown[]) => (part: NodePart) => void;
}

export type TOption = {
  id: string,
  title: string,
  hidden: boolean
}

export interface IListOptions {
  [id: string]: TOption
}

export interface IDropdownDefaultProps {
  fluid?: boolean,
  multiple?: boolean,
  search?: boolean,
  minCharacters?: number,
  placeholder?: string,
  data?: string | string[],
  options?: IListOptions,
  onSearchChange?: Function,
  onChange?: Function // TODO
}

export interface IDropdownProps extends IDropdownDefaultProps {
  isLoading: boolean,
  selected: string | string[],
  searchMatch: string,
  onSearch: (text: string) => void,
  onSelected: (selectedId: string) => (e: Event) => void
}

export interface IDropdownContainerProps extends IDropdownProps {
  onShowMenu: () => void,
  onHideMenu: () => void,
  isVisible: boolean,
}

export const hasOwnProp = (obj: object, prop: unknown) => {
  return typeof obj === 'object'
    && obj !== null
    && (typeof prop === 'string' || typeof prop === "number")
    && Object.prototype.hasOwnProperty.call(obj, prop);
};
