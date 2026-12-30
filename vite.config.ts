import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Chèn trạng thái chờ vào đầu mọi trang. CSS của trang dời xuống sau nó, để mạng chậm thì trạng thái chờ vẫn hiện trước. */
const loadingState = (): Plugin => ({
  name: "loading-state",
  transformIndexHtml: {
    order: "post",
    handler(html, { path }) {
      if (path.startsWith("/drafts/")) return html;
      const styles = html.match(/[ \t]*<link rel="stylesheet"[^>]*>\n?/g) ?? [];
      const head = styles.reduce((page, link) => page.replace(link, ""), html);
      return head.replace("<body>", () => `<body>\n${readFileSync("src/loading.html", "utf8")}${styles.join("")}`);
    },
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), loadingState()],
  build: {
    rolldownOptions: {
      /* Mỗi trang một file HTML. Thêm trang case mới thì thêm một dòng ở đây */
      input: ["index.html", "404.html", "projects/index.html", "work/heyjapan/index.html", "work/learn-through-video/index.html", "work/unichat/index.html"],
    },
  },
});
