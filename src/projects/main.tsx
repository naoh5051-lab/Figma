import { createRoot } from "react-dom/client";
import "../components/no-copy";
import "../index.css";
import { ProjectsPage } from "./ProjectsPage";

createRoot(document.getElementById("root")!).render(<ProjectsPage />);
