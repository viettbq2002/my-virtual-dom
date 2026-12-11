import createElement from "./core/create-element";
import { mount, render } from "./rerender";
import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app")!;
const div = document.createElement("div");
const h1 = document.createElement("h1");
h1.innerHTML = "Hello world!";
div.appendChild(h1);
app.appendChild(div);
/**
 * <div id="app">
 *     <h1 className="header" , style={font-size: "18px"}> Hello world </>
 * <div/>
 */
const testVDom = createElement(
  "div",
  {
    id: "app",
  },
  [
    createElement(
      "h1",
      {
        class: "list_title",
        style: "font-size: 25px",
      },
      ["Menu"],
    ),
    createElement("ul", { class: "list" }, [
      createElement("li", null, ["Coffee"]),
      createElement("li", null, ["Milk"]),
      createElement("li", null, ["Tea"]),
    ]),
    createElement(
      "p",
      {
        style: "color: red",
      },
      ["Mother fucking shiet it work"],
    ),
    createElement(
      "button",
      {
        onclick: () => console.log("Holy fuck . it work"),
      },
      ["Test button"],
    ),
  ],
);
const realDOM = render(testVDom);

mount(realDOM, app);

console.log(JSON.stringify(testVDom, null, 2));
