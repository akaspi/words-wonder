import { fileURLToPath } from "node:url";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The folder the site is served from: "/" locally, "/words-wonder/" on GitHub Pages
// (the publish workflow sets BASE_PATH).
const base = `/${(process.env.BASE_PATH ?? "").replace(/^\/|\/$/g, "")}/`.replace("//", "/");

export default defineConfig({
  base,
  resolve: {
    // "@/..." points at src/ (mirrored in jsconfig.json for the editor).
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  plugins: [
    tanstackStart({
      srcDirectory: "src",
      router: { basepath: base },
      // Static site: the build writes one HTML shell and the game runs entirely in the browser.
      spa: { enabled: true, prerender: { outputPath: "/index.html" } },
    }),
    react(),
  ],
});
