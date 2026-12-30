import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./components/no-copy";
import "./index.css";
import { preload, shouldPreload } from "./preloader";

const mount = () => createRoot(document.getElementById("root")!).render(<App />);

if (shouldPreload()) preload(mount);
else mount();
