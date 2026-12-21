import type { APIRoute } from "astro";
import { site as business } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(business.url);
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${new URL("sitemap-index.xml", origin).href}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
