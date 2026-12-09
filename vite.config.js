import { fileURLToPath } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Libraries bundled up front in dev, for the browser and the server. Without this, the
// first page to use one makes Vite re-bundle mid-request and that request fails.
const PREBUNDLE = [
  "@radix-ui/react-slot",
  "canvas-confetti",
  "class-variance-authority",
  "clsx",
  "lucide-react",
  "tailwind-merge",
];

export default defineConfig({
  resolve: {
    // "@/..." points at src/ (mirrored in jsconfig.json for the editor).
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  optimizeDeps: { include: PREBUNDLE },
  environments: {
    ssr: { optimizeDeps: { include: PREBUNDLE } },
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({ srcDirectory: "src" }),
    react(),
  ],
});
