import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
     strictPort: true,
  cors: true,
  hmr: {
    clientPort: 443,
  },
    allowedHosts: [
      "untravelling-yuri-flirtingly.ngrok-free.dev", // ngrok url
     
    ],
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
