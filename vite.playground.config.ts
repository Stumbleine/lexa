import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

// Keep the manifest's classic content script independent of shared ESM chunks.
export default defineConfig({
  plugins: [preact()],
  publicDir: false,
  build: {
    emptyOutDir: false,
    rollupOptions: { input: "playground.html" },
  },
});
