import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  base: "http://localhost:3001/",
  plugins: [
    react(),
    federation({
      name: "products",
      filename: "remoteEntry.js",
      exposes: {
        "./Component": "./src/Component.tsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    host: "0.0.0.0",
    port: 3001,
    cors: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 3001,
    strictPort: true,
    cors: true,
  },
  build: {
    target: "esnext",
  },
});
