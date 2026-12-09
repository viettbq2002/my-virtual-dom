import type { VNode, VProps } from "./vnode";

const createElement = (type: string, props?: VProps, children?: VNode[]) => {
  return {
    type,
    props,
    children,
  } satisfies VNode;
};

export default createElement;
