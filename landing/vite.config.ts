import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: ["index.html", "en/index.html"],
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "src/testSetup.ts",
  },
});
