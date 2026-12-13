import { getCollection, type CollectionEntry } from "astro:content";

// A deck post's body only imports its slides; the words a reader reads live in those files.
const slideSources = import.meta.glob<string>("/src/slides/**/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
});

function slidePaths(body: string): string[] {
  return [
    ...body.matchAll(
      /^import\s+\w+\s+from\s+["']@\/(slides\/[^"']+\.mdx)["'];?$/gm,
    ),
  ].map(([, path]) => `/src/${path}`);
}

function readableSource(body: string): string {
  const paths = slidePaths(body);
  if (paths.length === 0) return body;

  return paths
    .map((path) => {
      const source = slideSources[path];
      if (source === undefined) throw new Error(`Slide not found: ${path}`);
      return source;
    })
    .join("\n\n");
}

function plainText(body: string): string {
  return readableSource(body)
    .replace(/^import\s.+$/gm, "")
    .replace(/^#{1,6}\s.*$/gm, "")
    .replace(/<[^>]+>/g, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_`~>]/g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function readingTime(body: string): string {
  const words = plainText(body).split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 238))} min`;
}

export function excerpt(
  body: string,
  minLength = 320,
  maxLength = 480,
): string {
  const plain = plainText(body);

  const paragraphs = plain.split("\n").filter((p) => p.trim().length > 0);
  let result = "";

  for (const paragraph of paragraphs) {
    const candidate = result ? `${result} ${paragraph}` : paragraph;

    if (candidate.length >= minLength) {
      if (candidate.length <= maxLength) return candidate;

      const truncated = candidate.slice(0, maxLength);
      const lastSpace = truncated.lastIndexOf(" ");
      return `${truncated.slice(0, lastSpace)}…`;
    }

    result = candidate;
  }

  return result;
}

// Each imported slide file is one slide of the deck.
export function slideCount(body: string): number {
  return slidePaths(body).length;
}

// The longest run of whole sentences from the start of text within max
// characters; the first sentence always, even when it runs past max.
export function wholeSentences(text: string, max = 170): string {
  const sentences = text.match(/[^.?!…]+[.?!]+["')]?/g) ?? [text];
  return sentences
    .reduce(
      (kept, s) => (kept && (kept + s).length > max ? kept : kept + s),
      "",
    )
    .trim();
}

// Posts a reader can open, newest first; drafts show only in dev.
export async function publishedPosts(): Promise<CollectionEntry<"blog">[]> {
  const posts: CollectionEntry<"blog">[] = await getCollection("blog");
  return posts
    .filter((post) => (import.meta.env.PROD ? !post.data.draft : true))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// The line a list shows under a post's title: its description, or its first whole sentences.
export function lead(post: CollectionEntry<"blog">): string {
  return post.data.description ?? wholeSentences(excerpt(post.body ?? ""));
}

// Link previews need a line even when a post shows none under its title.
export function summary(post: CollectionEntry<"blog">): string {
  return post.data.description ?? excerpt(post.body ?? "", 100, 160);
}

// A post's words as plain markdown, in reading order, with no component
// markup. A component's `paras` strings (FigureStory) stay as paragraphs.
export function markdown(body: string, site: URL): string {
  return readableSource(body)
    .replace(/^import\s.+$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<[A-Z][^>]*\/>/g, (component) =>
      [...component.matchAll(/paras:\s*\[([\s\S]*?)\]/g)]
        .flatMap(([, list]) =>
          [...(list ?? "").matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(([, s]) => s),
        )
        .join("\n\n"),
    )
    .replace(/<\/?[a-zA-Z][^>]*>/g, "")
    .replace(/\]\(\//g, `](${new URL("/", site).href}`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
