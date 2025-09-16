import { defineConfig } from "vite";

export default defineConfig({

  // Importar jquery a vite.
  optimizeDeps: {
    include: ['jquery'],
  },
});