# Scroll slides for the taste post

## Problem
`what-the-hell-is-taste` is a handbook of 11 slides, not prose. Each beat fills one screen and the page snaps between them. `BlogPostLayout` wraps every post in a narrow `.blog-prose` column, so it cannot host this.

## Decision (confidence 80%)
- `Slide.astro`: `min-h-svh`, `snap-start`, label `05 / 11` or `Background`. Kind `background` gets a surface band.
- `SlideDeck.astro`: wrapper. `html:has(.slide-deck)` sets `scroll-snap-type: y proximity`. Proximity, not mandatory, so a slide taller than a phone screen still scrolls. No animation, so no `prefersReducedMotion()` check.
- Slide styles are global CSS scoped under `.slide-body`, because MDX children carry no Astro scope attribute.
- New frontmatter field `format: "prose" | "deck"` (default `prose`). `BlogPostLayout` renders the old markup unchanged for `prose`. For `deck` it renders the header in the narrow column, the deck full width (each slide holds a `max-w-4xl` column), then the footer.
- Header sits above slide 01 and scrolls away; it is not a snap target.
- Slides pad 5rem on top (fixed desktop nav) and 6rem on bottom on phones (fixed tab bar).

## Implementation
- `src/components/Slide.astro`, `src/components/SlideDeck.astro`
- `src/layouts/BlogPostLayout.astro`, `src/pages/blog/[slug].astro`, `src/content.config.ts`
- `src/content/blog/what-the-hell-is-taste.mdx`: imports each `src/slides/...` file and wraps it in `Slide`.

## Known gap
`readingTime()` and `excerpt()` read `post.body`, which holds no slide text. Reading time shows "1 min" and the excerpt is empty.

## Reversibility
Delete the two components, the `format` field and its two pass-throughs, and the deck branch in `BlogPostLayout`. No other post changes.
