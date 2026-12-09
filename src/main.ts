import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app")!;
const div = document.createElement("div");
const h1 = document.createElement("h1");
h1.innerHTML = "Hello world!";
div.appendChild(h1);
app.appendChild(div);
console.log("Hello world");
