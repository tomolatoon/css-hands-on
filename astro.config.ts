import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";

export default defineConfig({
  integrations: [
    react(),
    expressiveCode({
      themes: ["github-dark", "github-light"],
      useDarkModeMediaQuery: true,
      styleOverrides: {
        codeFontSize: "0.775rem",
        codeLineHeight: "1.7",
        codeFontFamily: 'ui-monospace, "Cascadia Mono", "Fira Code", monospace',
        borderRadius: "0.5rem",
      },
    }),
    mdx(),
  ],
  outDir: "./dist",
  output: "static",
  prefetch: {
    defaultStrategy: "hover",
    prefetchAll: true,
  },
  server: {
    host: true,
    port: 4321,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
