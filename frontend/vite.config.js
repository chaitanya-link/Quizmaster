import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5173,
    // For local `npm run dev`: forward /api calls to the backend
    proxy: { "/api": "http://localhost:5000" },
  },
});
