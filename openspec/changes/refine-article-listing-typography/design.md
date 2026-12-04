## Context

See proposal.md for motivation; requirements are in `specs/article-listing/spec.md`.

Current state:

- One component, `ArticleCard` in `components/Card.tsx`, renders every article entry. It is used by `app/Main.tsx` (home, 5 posts), `layouts/ListLayoutWithTags.tsx` (`/posts`, tag pages) and `layouts/ListLayout.tsx`. Changing the card changes all listings at once, so listing pages themselves need no edits.
- `ArticleCard` wraps an `<article>` in `CardShell` (shared with `ProjectCard` and `SpeakingCard`). Title link uses a stretched `::after` so the whole card is one link; tags sit above it with `relative z-10`.
- Current card: `gap-3 p-5 sm:p-6`; date `text-sm text-muted`; title `text-xl font-semibold tracking-tight` in Inter; summary `text-muted line-clamp-3 text-base`; hover `border-accent/50 shadow-card-hover`, title only changes colour when the title itself is hovered.
- `Tag` (`components/Tag.tsx`) is a bordered `bg-surface` pill, `px-2 py-0.5 text-xs` (~20px tall, under the 24px target size). It is also used in `layouts/PostLayout.tsx`.
- Geist is loaded in `app/layout.tsx` via `next/font/google` at weight `700` only, exposed as `--font-geist` and used through `--font-wordmark`.
- Design tokens live in `css/tailwind.css`: `--bt-*` colour roles (`bg`, `surface`, `border`, `border-strong`, `fg`, `muted`, `accent`, `accent-hover`, `accent-subtle`, `ring`), `--radius-card`, `--radius-control`, `--shadow-card`, `--shadow-card-hover`, and `bt-*` component classes (`bt-page-title`, `bt-h3`, ...). A contrast audit comment documents every colour pair.

## Goals / Non-Goals

**Goals:**

- All changes land in `Card.tsx`, `Tag.tsx`, `tailwind.css` and one font-weight line in `layout.tsx`.
- Reuse existing colour, radius, shadow and motion tokens; add only a font token and one component class.

**Non-Goals:**

- Restyling `ProjectCard` or `SpeakingCard` titles (they keep Inter; can adopt the new class later).
- Changing list gaps, `MAX_DISPLAY`, sidebar, pagination, `PageHeader`, or the "All articles" button.
- Changing tag label text (the existing space→hyphen display is content behaviour, left as-is).

## Decisions

### 1. Load Geist 600 and add a `--font-heading` token

Add `'600'` to the Geist `weight` array in `app/layout.tsx` (keeping `700` for the wordmark). In `@theme` add `--font-heading: var(--font-geist), var(--font-inter), ui-sans-serif, system-ui, sans-serif;`, which gives a `font-heading` utility.

- _Why a new token instead of reusing `--font-wordmark`:_ same stack today, but the names describe different roles; the wordmark could change independently. Cheap to keep separate.
- _Alternative:_ switch Geist to the variable font (no `weight`). Rejected: loads the full axis for two weights.
- Cost: one extra woff2 (~20 KB, latin subset), preloaded by `next/font` with `display: swap`.

### 2. A `.bt-card-title` component class

In `@layer components` add `.bt-card-title`: `font-family: var(--font-heading)`, `font-weight: 600`, `font-size: var(--text-xl)` with `line-height: 1.35`, `letter-spacing: -0.02em`, `color: var(--bt-fg)`; from `40rem` up use `1.375rem` (22px). This follows the existing `bt-page-title` / `bt-h3` pattern and keeps the title definition in one place for every listing.

- _Alternative:_ a long utility string in `Card.tsx`. Rejected: the CSS already uses `bt-*` classes for typographic roles; a class is easier for `ProjectCard`/`SpeakingCard` to adopt later.

### 3. Card hierarchy and spacing

Inside `ArticleCard`, replace the uniform `gap-3` with explicit tiers:

| Element | Treatment                                                                              |
| ------- | -------------------------------------------------------------------------------------- |
| Date    | `text-muted/85 text-sm tabular-nums`, kept above the title (5.21:1 light, 5.68:1 dark) |
| Title   | `bt-card-title`, `mt-1.5` after the date                                               |
| Summary | `text-muted text-[0.9375rem] leading-relaxed line-clamp-3`, `mt-2`                     |
| Tags    | `mt-4` row, `gap-1.5` between chips                                                    |

Padding stays `p-5 sm:p-6` so the card's outer size and the list width don't change. The date uses `muted` at 85% opacity so it sits a step below the summary. 80% was rejected: 4.60:1 in light leaves no margin over 4.5:1.

### 4. Whole-card hover and focus

Add `group` to `CardShell` and make the title link `group-hover:text-accent focus-visible:text-accent`. Card hover/focus: `hover:border-accent/40 hover:shadow-card-hover`, and `border-accent/60` + `shadow-card-hover` under `has-[[data-card-link]:focus-visible]`. Focus styles key off the article link only, not `focus-within`, so focusing a tag doesn't highlight the whole card. Linked `ProjectCard`s use the same link props. Transition `border-color, box-shadow, color` using the existing `--bt-duration` / `--bt-ease` defaults. No transforms. The existing global `prefers-reduced-motion` rule already removes transition time.

Focus visibility: the stretched link's outline currently wraps only the title text. Move the visible ring to the card: mark the title link with `data-card-link`, give it `focus-visible:outline-none`, and give the shell `has-[[data-card-link]:focus-visible]:outline-2 …:outline-ring …:outline-offset-2` so the whole card shows the ring when the article link has keyboard focus. Because the selector targets only `[data-card-link]`, focusing a tag rings just the tag.

- _Alternative:_ `focus-within` ring on the shell. Rejected: it would also ring the whole card when a tag is focused, which is misleading.
- `CardShell` is shared, so linked `ProjectCard`s get the same hover/focus refinement. That keeps the one-surface rule from the design system and is intended.

### 5. Tag chips

Tag text uses a new `--bt-muted-strong` token, `color-mix(in oklab, var(--bt-muted) 80%, var(--bt-fg))`, a slight lift over `muted` (7.40 → 9.01 light, 6.74 → 8.16 dark) that stays below summary-text weight. New `Tag` classes: `bg-surface text-muted-strong border-transparent rounded-control inline-flex items-center border px-2.5 py-1 text-xs leading-4 font-medium` (16px line + 8px padding + 2px border = 26px). Link variant adds `hover:bg-accent-subtle hover:text-accent focus-visible:bg-accent-subtle focus-visible:text-accent`.

- In light theme the chip is zinc-50 on a white card, which is very faint. Use a light-mode border of `border-border` and drop it in dark mode (`dark:border-transparent`), where zinc-900 on zinc-950 already reads as a filled chip. Contrast: `muted` on `surface` 7.40 / 6.74; `accent` on `accent-subtle` must be confirmed (sky-700 on sky-50 is ~5.4:1; sky-400 on 12% sky over zinc-950 is ~7.5:1); record both in the contrast audit comment.
- _Alternative for text:_ `zinc-700` / `zinc-300` (10.0 / 12.0). Rejected as too close to body text; a 30% fg mix (≈9.9 light) likewise.
- _Alternative:_ an `accent-subtle` resting background. Rejected: tints every card blue and competes with the title.
- Applies to the post header too (`PostLayout`); that is a visual improvement with no structural change.

### 6. Summary clamping

Keep Tailwind `line-clamp-3` (uses `-webkit-line-clamp`, widely supported, visual only so screen readers get the full text). Fix it at three lines at every breakpoint and in every listing, since all listings use the same component. No min-height: cards with short summaries stay short rather than padding with blank space.

## Risks / Trade-offs

- [Geist 600 may look heavy next to Inter body text] → tune with `letter-spacing` and size during visual review; fallback is weight 600 in Inter, still on-spec.
- [`:has()` support] → supported in all evergreen browsers since late 2023; where unsupported, the link's default focus outline still shows (degrades to current behaviour). Keep the default outline unless `:has` applies, by scoping `focus-visible:outline-none` with `supports-[selector(:has(*))]:`.
- [Tag style change also hits post headers] → accepted and called out in the proposal; check one post page during verification.
- [`yarn build` overwrites `.next` and breaks a running `yarn dev`] → restart `yarn dev` after building, or serve `out/` separately.
- [Uncommitted work on the `header-polish` branch] → implement on a fresh branch from the current one, or commit header work first, so this change can be reviewed on its own.

## Migration Plan

Pure presentation change. Ship via a branch and PR; rollback is reverting the commit. No content, URL or data changes.
