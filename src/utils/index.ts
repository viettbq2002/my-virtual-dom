const isEventAttr = (key: string) => key.startsWith("on");

const toEventName = (key: string) => key.slice(2).toLowerCase();
type Nil = undefined | null;
const isNil = <T>(value: T | Nil): value is Nil => {
  return value === undefined || value === null;
};
const isString = <T>(value: T | Nil | string): value is string => {
  return typeof value === "string" && !isNil(value);
};
export { isEventAttr, toEventName, isNil, isString };
