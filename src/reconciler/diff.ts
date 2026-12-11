import type { VNode, VProps } from "../core";
import { isNil, isString } from "../utils";

type Patch =
  | { type: "UPDATE_TEXT"; value: string }
  | { type: "REMOVE" }
  | { type: "REPLACE"; node: VNode }
  | { type: "SKIP" }
  | { type: "CREATE"; node: VNode };

const diff = (newNode?: VNode | null, oldNode?: VNode | null): Patch => {
  if (isNil(newNode) && isNil(oldNode)) return { type: "SKIP" };
  if (isNil(newNode)) return { type: "REMOVE" };
  if (isNil(oldNode)) return { type: "CREATE", node: newNode };
  if (isString(newNode) && isString(oldNode) && newNode !== oldNode)
    return { type: "UPDATE_TEXT", value: newNode };
};

const diffProps = (newProps?: VProps | null, oldProps?: VProps | null) => {};

const diffChildren = (newChild: VNode[], oldChild: VNode[]) => {};

export default diff;
