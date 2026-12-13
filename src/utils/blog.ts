type BadgeVariant = "skill" | "category" | "status";

interface TagConfig {
  label: string;
  variant: BadgeVariant;
}

const TAG_CONFIG: Record<string, TagConfig> = {
  ai: { label: "Coding Agents", variant: "skill" },
  engineering: { label: "Engineering Culture", variant: "category" },
};

const DEFAULT_CONFIG: TagConfig = { label: "", variant: "category" };

// A deck post's body only imports its slides; the words a reader reads live in those files.
const slideSources = import.meta.glob<string>("/src/slides/**/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
});

function readableSource(body: string): string {
  const slidePaths = [
    ...body.matchAll(
      /^import\s+\w+\s+from\s+["']@\/(slides\/[^"']+\.mdx)["'];?$/gm,
    ),
  ].map(([, path]) => `/src/${path}`);
  if (slidePaths.length === 0) return body;

  return slidePaths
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

export function mapTagToBadge(tag: string): TagConfig {
  const config = TAG_CONFIG[tag] ?? DEFAULT_CONFIG;
  return {
    label: config.label || tag,
    variant: config.variant,
  };
}
