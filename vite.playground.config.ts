import { defineConfig } from "vite";

// Keep the manifest's classic content script independent of shared ESM chunks.
export default defineConfig({
  esbuild: { jsx: "automatic", jsxImportSource: "preact" },
  publicDir: false,
  build: {
    emptyOutDir: false,
    rollupOptions: { input: "playground.html" },
  },
});
