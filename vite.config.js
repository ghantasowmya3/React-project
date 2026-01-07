import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",             // Important for OneDrive paths
  server: {
    open: true,           // automatically opens browser
    historyApiFallback: true // fix 404 for React Router routes
  }
});
