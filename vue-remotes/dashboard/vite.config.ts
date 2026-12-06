import { defineConfig } from "vite";
import federation from "@originjs/vite-plugin-federation";
import vue from "@vitejs/plugin-vue";
export default defineConfig({
  base: "http://localhost:4001/",
  plugins: [
    vue(),
    federation({
      name: "dashboard",
      filename: "remoteEntry.js",
      exposes: { "./mount": "./src/mount.ts" },
    }),
  ],
  server: { host: "0.0.0.0", port: 4001, cors: true },
  preview: { host: "0.0.0.0", port: 4001, strictPort: true, cors: true },
  build: { target: "esnext" },
});
