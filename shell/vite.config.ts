import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [react(), federation({
    name: "shell",
    remotes: {
      products: "http://localhost:3001/assets/remoteEntry.js",
      cart: "http://localhost:3002/assets/remoteEntry.js",
      profile: "http://localhost:3003/assets/remoteEntry.js",
      dashboard: "http://localhost:4001/assets/remoteEntry.js",
      reports: "http://localhost:4002/assets/remoteEntry.js"
    },
    shared: ["react", "react-dom"]
  })],
  server: { host: "0.0.0.0", port: 3000, strictPort: true }
});
