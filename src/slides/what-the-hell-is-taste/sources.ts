// Cited sources. Array order is the citation number: append at the end so
// existing numbers stay stable. Titles are as read on the source page.
export const sources = [
  {
    key: "ttft",
    authors: "Andy Matuschak & Michael Nielsen",
    title: "How can we develop transformative tools for thought?",
    url: "https://numinous.productions/ttft/",
  },
  {
    key: "move37",
    title: "The Sadness and Beauty of Watching Google's AI Play Go",
    site: "WIRED",
    url: "https://www.wired.com/2016/03/sadness-beauty-watching-googles-ai-play-go/",
  },
  {
    key: "erdos",
    title:
      "An OpenAI model has disproved a central conjecture in discrete geometry",
    site: "OpenAI",
    url: "https://openai.com/index/model-disproves-discrete-geometry-conjecture/",
  },
] as const;

export type SourceKey = (typeof sources)[number]["key"];

/** 1-based citation number for a key. Throws on an unknown key. */
export function sourceNumber(key: string): number {
  const index = sources.findIndex((s) => s.key === key);
  if (index === -1) {
    throw new Error(
      `Unknown source key "${key}". Add it to sources.ts. Known keys: ${sources.map((s) => s.key).join(", ")}`,
    );
  }
  return index + 1;
}
