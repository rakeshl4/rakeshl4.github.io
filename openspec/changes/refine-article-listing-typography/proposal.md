## Why

The article list is the first thing readers see on the home page, `/posts` and tag pages, but its typography is flat: date, title, summary and tags sit at similar visual weights, titles use the body font (Inter) while the BinaryTrails wordmark uses Geist, and tags look like bordered form controls. A tighter, more deliberate hierarchy will make the listing read like a professional developer publication without changing layout or content.

## What Changes

- Article card titles use Geist Semibold (600), matching the wordmark's family, with a consistent size, leading and tracking.
- Clearer visual hierarchy inside each card: quiet date line (small, muted, tabular figures) → prominent title → muted summary at comfortable line height → tag row, with deliberate spacing between each tier.
- Article summaries are clamped to the same number of lines on every listing (home, `/posts`, tag pages), with the full text still available to assistive technology.
- Refined card surface: tuned padding, a subtle border, and a hover/focus state that shifts border and shadow and tints the title with the accent colour. No scaling or movement.
- Tags restyled as subtle filled chips (surface background, consistent padding, minimum 24px target height) with an accent-tinted hover/focus state. Because `Tag` is shared, the same style also appears in the post page header.
- No changes to the header, navigation, page structure, content width, list layout, or post content.

## Capabilities

### New Capabilities

- `article-listing`: How articles are presented in listings (home page, `/posts`, tag pages): card typography and hierarchy, summary clamping, card interaction states, and tag chip styling.

### Modified Capabilities

<!-- None. openspec/specs/ has no archived capabilities yet. Related requirements (card surface, hover limits, typography system) live in the in-progress `modernise-site-foundation` change; this change stays within those constraints. -->

## Impact

- `components/Card.tsx`: `ArticleCard` markup/classes; `CardShell` hover/focus treatment (also affects linked `ProjectCard`s, keeping one shared surface).
- `components/Tag.tsx`: chip styling (used by article cards and `layouts/PostLayout.tsx`).
- `app/layout.tsx`: load Geist weight 600 alongside 700.
- `css/tailwind.css`: add a heading font token and a card-title component class, reusing existing `--bt-*` colour tokens.
- No new dependencies, no content or route changes, no changes to `app/Main.tsx` or list layouts beyond what the shared card already renders.
