import { frontmatter as statsbomb } from "@/pages/portfolio/statsbomb.mdx";

// Every indexed page outside the blog collection. Home, Portfolio, Blog and
// Contact show their description as their lead text; About and Resume quote
// the start of theirs, so change both together. The sitemap and llms.txt list
// these pages, so a page left out here stays unlisted.
export interface Page {
  path: string;
  title: string;
  description: string;
}

export const pages = {
  home: {
    path: "/",
    title: "Saad Shahd - Software Engineer",
    description:
      "For years I chased systems that couldn't break. They broke anyway, at 2am, under load. Now I ask: when this fails, how fast can we see it, name it, and bring it back?",
  },
  portfolio: {
    path: "/portfolio",
    title: "Portfolio - Saad Shahd",
    description: "Selected case studies showcasing technical depth and impact",
  },
  statsbomb: {
    path: "/portfolio/statsbomb",
    title: statsbomb.title,
    description: statsbomb.description,
  },
  about: {
    path: "/about",
    title: "About - Saad Shahd",
    description:
      "Exploring how LLMs reveal design possibilities beyond code generation—architectural partnership, not just automation. Based in UK, working with distributed teams on fintech content systems.",
  },
  resume: {
    path: "/resume",
    title: "Resume - Saad Shahd",
    description:
      "Building realtime distributed systems that scale through architectural separation. DSLs let domain experts express rules without code.",
  },
  blog: {
    path: "/blog",
    title: "Blog - Saad Shahd",
    description:
      "On systems, engineering, and the questions worth sitting with",
  },
  contact: {
    path: "/contact",
    title: "Contact - Saad Shahd",
    description:
      "Curious about realtime systems, functional thinking, or architectural patterns that make failure recoverable instead of catastrophic? I'd love to explore how these patterns apply to your context.",
  },
} satisfies Record<string, Page>;
