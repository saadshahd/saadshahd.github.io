import type { APIRoute } from "astro";
import { pages } from "@/data/pages";
import { publishedPosts } from "@/utils/blog";

// Every indexed page, per https://www.sitemaps.org/protocol.html.
export const GET: APIRoute = async ({ site }) => {
  const posts = await publishedPosts();
  const entries: { path: string; lastmod?: Date }[] = [
    ...Object.values(pages),
    ...posts.map((post) => ({
      path: `/blog/${post.id}`,
      lastmod: post.data.date,
    })),
  ];
  const urls = entries.map(({ path, lastmod }) =>
    [
      "  <url>",
      `    <loc>${new URL(path, site).href}</loc>`,
      ...(lastmod
        ? [`    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>`]
        : []),
      "  </url>",
    ].join("\n"),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml + "\n", {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
