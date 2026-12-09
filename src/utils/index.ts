const isEventAttr = (key: string) => key.startsWith("on");

const toEventName = (key: string) => key.slice(2).toLowerCase();

export { isEventAttr, toEventName };
