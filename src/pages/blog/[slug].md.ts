import type { APIRoute, GetStaticPaths } from "astro";
import type { CollectionEntry } from "astro:content";
import { markdown, publishedPosts, summary } from "@/utils/blog";

// Each post as plain markdown, so a reader without a browser gets a deck's
// words in order without slide markup.
export const getStaticPaths = (async () =>
  (await publishedPosts()).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: CollectionEntry<"blog"> }> = ({
  props: { post },
  site,
}) =>
  new Response(
    [
      `# ${post.data.title}`,
      `> ${summary(post)}`,
      `Published ${post.data.date.toISOString().slice(0, 10)}`,
      markdown(post.body ?? "", site!),
    ].join("\n\n") + "\n",
    { headers: { "Content-Type": "text/markdown; charset=utf-8" } },
  );
