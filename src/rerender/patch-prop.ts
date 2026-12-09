import { toEventName } from "../utils";
type ListenMap = Record<string, EventListener>;
interface VDomElement extends HTMLElement {
  _listener?: ListenMap;
}
// just click and input event for now
export type clickHandler = (event: MouseEvent) => void;
export type InputHandler = (event: InputEvent) => void;

export interface VEventHandlers {
  onClick: clickHandler;
  onDblClick?: clickHandler;
  onInput: InputHandler;
}

export const LISTENER = Symbol.for("listener");

export const attachListener = ($el: HTMLElement, attrKey: string, handler: EventListener) => {
  const eventName = toEventName(attrKey);
  const element = $el as VDomElement;
  if (!element._listener) {
    element._listener = {};
  }
  element._listener[eventName] = handler;
  $el.addEventListener(eventName, handler);
};
