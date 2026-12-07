import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync } from "node:fs";

// The template folders (templates/*) stay plain HTML/JS, exactly as before.
// In dev, Vite serves them straight from the project root.
// In the build, this plugin copies them untouched into dist/templates.
const copyTemplates = () => ({
  name: "copy-zikra-templates",
  apply: "build",
  closeBundle() {
    cpSync("templates", "dist/templates", { recursive: true });
  },
});

export default defineConfig({
  base: "./", // relative paths, so any repo name or custom domain works
  plugins: [react(), copyTemplates()],
});
