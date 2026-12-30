import { createRoot } from "react-dom/client";
import "../components/no-copy";
import "../index.css";
import { CasePage } from "./CasePage";
import { heyjapan } from "./heyjapan";
import { learnThroughVideo } from "./learn-through-video";
import type { CaseStudy } from "./types";
import { unichat } from "./unichat";

/** Tên bài ghi ở data-case trong file HTML của từng trang. */
const studies: Record<string, CaseStudy> = { heyjapan, "learn-through-video": learnThroughVideo, unichat };

const root = document.getElementById("root")!;
createRoot(root).render(<CasePage study={studies[root.dataset.case!]} />);
