import mount from "./create-dom";
import {
  attachListener,
  type clickHandler,
  type InputHandler,
  type VEventHandlers,
} from "./patch-prop";
import render from "./render";

export { render, attachListener, mount };
export type { clickHandler, InputHandler, VEventHandlers };
