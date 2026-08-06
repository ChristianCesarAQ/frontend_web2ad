import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    allowedHosts: "all",
    proxy: {
      "/auth": { target: "http://localhost:8000", changeOrigin: true },
      "/analyze": { target: "http://localhost:8000", changeOrigin: true },
      "/generate": { target: "http://localhost:8000", changeOrigin: true },
      "/email": { target: "http://localhost:8000", changeOrigin: true },
      "/chat": { target: "http://localhost:8000", changeOrigin: true },
      "/history": { target: "http://localhost:8000", changeOrigin: true },
    },
  },
});
