// Plantilla oficial Astro + Tailwind + Motion; integración React para conservar el diseño original.
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: process.env.SITE_URL || "https://indie-lab-ecuador.pages.dev",
  integrations: [react(), sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
