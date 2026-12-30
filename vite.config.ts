import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      /* Mỗi trang một file HTML. Thêm trang case mới thì thêm một dòng ở đây */
      input: ["index.html", "404.html", "projects/index.html", "work/heyjapan/index.html", "work/learn-through-video/index.html", "work/unichat/index.html"],
    },
  },
});
