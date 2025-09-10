import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  root: ".", // project root
  server: {
    port: 3000
  },
  build: {
    rollupOptions: {
      input: "preview/index.html" // 👈 entry point set
    }
  }
});
