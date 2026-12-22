import { render } from "preact";
import { Playground } from "./Playground";
import "../styles/highlight.scss";
import "../styles/playground.scss";

render(<Playground />, document.getElementById("app")!);
