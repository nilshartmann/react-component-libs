import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      pages: [
        { path: "/404", prerender: { enabled: true, outputPath: "/404.html" } },
        {
          path: "/llms.txt",
          prerender: { enabled: true, outputPath: "/llms.txt" },
        },
      ],
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
    }),
    react(),
  ],
});
