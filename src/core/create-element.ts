import type { VNode, VProps } from "./vnode";

const createElement = (type: string, props?: VProps | null, children?: VNode[]) => {
  return {
    type,
    props,
    children,
  } satisfies VNode;
};

export default createElement;
