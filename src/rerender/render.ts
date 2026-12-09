import type { VNode } from "../core";
import { isEventAttr } from "../utils";
import { attachListener } from "./patch-prop";

const render = (node: VNode) => {
  if (typeof node === "string") {
    return document.createTextNode(node);
  }
  const { type, props, children } = node;
  const $el = document.createElement(type);
  // attach props (attribute)
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === "function" && isEventAttr(k)) {
        attachListener($el, k, v);
      }
      $el.setAttribute(k, String(v));
    }
  }
  if (children) {
    for (const child of children) {
      $el.appendChild(render(child));
    }
  }
  return $el;
};

export default render;
