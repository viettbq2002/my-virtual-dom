import mount from "./create-dom";
import {
  attachListener,
  type clickHandler,
  type InputHandler,
  type VEventHandlers,
  LISTENER,
} from "./patch-prop";
import render from "./render";

export { render, attachListener, LISTENER, mount };
export type { clickHandler, InputHandler, VEventHandlers };
