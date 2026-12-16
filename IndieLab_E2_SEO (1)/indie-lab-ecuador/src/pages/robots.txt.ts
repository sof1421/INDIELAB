
import type { APIRoute } from "astro";

export const GET: APIRoute = () =>
  new Response(
    "User-agent: *\nAllow: /\n\nSitemap: https://indielab-qb0a.netlify.app/sitemap-index.xml\n",
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    }
  );
