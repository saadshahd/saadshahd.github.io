import type { APIRoute } from "astro";
import { pages, type Page } from "@/data/pages";
import { person } from "@/data/person";
import { publishedPosts, summary } from "@/utils/blog";

// The site for language models, in the format of https://llmstxt.org.
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const link = (page: Page) =>
    `- [${page.title}](${url(page.path)}): ${page.description}`;
  const posts = await publishedPosts();

  const text = [
    `# ${person.name}`,
    `> ${pages.home.description}`,
    "## Blog",
    posts
      .map(
        (post) =>
          `- [${post.data.title}](${url(`/blog/${post.id}.md`)}): ${summary(post)}`,
      )
      .join("\n"),
    "## Portfolio",
    [pages.portfolio, pages.statsbomb].map(link).join("\n"),
    "## Optional",
    [pages.about, pages.resume, pages.contact, pages.blog].map(link).join("\n"),
  ].join("\n\n");

  return new Response(text + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
