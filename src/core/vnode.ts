
export type VAttribute = boolean | string | number | ((event: Event) => void);

export type VProps = Record<string, VAttribute>;
export type VNode = VElement | string;

export interface VElement {
  type: string;
  props?: VProps | null;
  children?: VNode[] | null;
}
