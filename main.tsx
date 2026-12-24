import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./style.css";
import { App } from "./App";
const node = document.getElementById("root")!;
if (node.hasChildNodes())
  hydrateRoot(node, <App path={document.body.dataset.path!} />);
else {
  const path = decodeURI(location.pathname).replace(/^\/|\/$/g, "");
  let base = document.createElement("base");
  base.href = "/";
  document.head.append(base);
  createRoot(node).render(<App path={path} />);
}
