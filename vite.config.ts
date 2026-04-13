import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,   
    allowedHosts: true,     // 👈 allows external access (0.0.0.0)
  },
});