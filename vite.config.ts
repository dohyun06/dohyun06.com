import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // index.html is the portfolio, cv.html is served at /cv
  build: { rollupOptions: { input: ["index.html", "cv.html"] } },
});
