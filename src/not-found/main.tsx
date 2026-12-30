import { createRoot } from "react-dom/client";
import "../components/no-copy";
import "../index.css";
import { NotFound } from "./NotFound";

createRoot(document.getElementById("root")!).render(<NotFound />);
