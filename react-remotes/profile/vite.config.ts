import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
export default defineConfig({
  base: "http://localhost:3003/",
  plugins: [
    react(),
    federation({
      name: "profile",
      filename: "remoteEntry.js",
      exposes: { "./Component": "./src/Component.tsx" },
      shared: ["react", "react-dom"],
    }),
  ],
  server: { host: "0.0.0.0", port: 3003, cors: true },
  preview: { host: "0.0.0.0", port: 3003, strictPort: true, cors: true },
  build: { target: "esnext" },
});
