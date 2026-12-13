// A deck's cited sources. List order is the citation number: append at the
// end so existing numbers stay stable. Titles are as read on the source page.
export interface Source {
  key: string;
  title: string;
  url: string;
  authors?: string;
  /** Year, venue or edition: shown under the title, outside the link. */
  detail?: string;
  site?: string;
}

/** 1-based citation number for a key. Throws on an unknown key. */
export function sourceNumber(sources: readonly Source[], key: string): number {
  const index = sources.findIndex((s) => s.key === key);
  if (index === -1) {
    throw new Error(
      `Unknown source key "${key}". Add it to the deck's sources.ts. Known keys: ${sources.map((s) => s.key).join(", ")}`,
    );
  }
  return index + 1;
}
