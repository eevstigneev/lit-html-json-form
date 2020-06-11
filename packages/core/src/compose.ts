import {TemplateResult} from 'lit-html/lib/template-result.js';

export type MiddlewarePropNext = ((props: unknown) => TemplateResult | null) | null;
export type MiddlewareProps<P = {}> = P & { next: MiddlewarePropNext }
export interface ComponentType<P = {}> {
  (props: MiddlewareProps<P>): TemplateResult | null
}
interface Compose<P> {
  (props:  MiddlewareProps<P>): TemplateResult | null
}

export default function compose<P extends MiddlewareProps>(widgets: ComponentType<P>[]):Compose<P> {
  return function Composed(props:P) {
    const dispatch = (nextProps:P, i:number) => {
      const Widget = widgets[i];
      if (i >= widgets.length) {
        return props.next ? props.next(nextProps) : null;
      }
      const parentProps: P = {
        ...nextProps,
        next: (_props: P) => dispatch(_props, i + 1),
      };
      return Widget(parentProps); // todo: make for customHtmlElement too
    };
    return dispatch(props, 0);
  };

}
