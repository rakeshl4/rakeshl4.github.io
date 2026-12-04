## 1. Setup

- [x] 1.1 Create a branch for this change (e.g. `refine-article-listing`) so it can be reviewed apart from the uncommitted `header-polish` work; verify with `git branch --show-current`

## 2. Tokens and fonts

- [x] 2.1 In `app/layout.tsx`, change the Geist `weight` to `['600', '700']` and update the comment (no longer wordmark-only); verify in `yarn dev` DevTools > Network that a Geist 600 woff2 loads and the wordmark still renders at 700
- [x] 2.2 In `css/tailwind.css` `@theme`, add `--font-heading` (Geist → Inter → system sans); verify the `font-heading` utility resolves by inspecting a test element in DevTools
- [x] 2.3 In `@layer components`, add `.bt-card-title` (heading font, 600, `text-xl` / 1.35 leading / -0.02em tracking, 1.375rem from 40rem up, `--bt-fg`); verify computed styles on a card title at 375px and 1280px widths
- [x] 2.4 Extend the contrast audit comment with tag pairs (`muted` on `surface`, `accent` on `accent-subtle`, light and dark); verify each value is ≥ 4.5:1 with a contrast checker

## 3. Article card

- [ ] 3.1 In `components/Card.tsx`, add `group` and the refined hover/focus classes to `CardShell` (border `accent/40` on hover, `accent/60` when the article link has keyboard focus, `shadow-card-hover`, no transforms) plus the `has-[[data-card-link]:focus-visible]` outline; verify hover on a home card changes border/shadow only and a linked project card on `/projects` gets the same treatment
- [x] 3.2 Restructure `ArticleCard` spacing: date `text-muted/85 text-sm tabular-nums`, title `bt-card-title` with `mt-1.5`, summary `text-[0.9375rem] leading-relaxed line-clamp-3` with `mt-2`, tags row `mt-4 gap-1.5`; keep `p-5 sm:p-6`; verify order and spacing on the home page and that a post without summary/tags leaves no empty gap
- [ ] 3.3 Add `data-card-link`, `group-hover:text-accent`, `focus-visible:text-accent` and `focus-visible:outline-none` (scoped to `:has` support) to the title link; verify tabbing through `/posts` rings the whole card on the article link, rings only the chip on a tag, and the title turns accent on card hover

## 4. Tag chips

- [ ] 4.1 Add a `--bt-muted-strong` token (muted 80% + fg 20%, both themes) and update `components/Tag.tsx` classes: `bg-surface text-muted-strong rounded-control inline-flex items-center border border-border dark:border-transparent px-2.5 py-1 text-xs leading-4 font-medium`; link variant adds `hover:`/`focus-visible:` `bg-accent-subtle text-accent`; verify chips measure ≥ 24px tall in DevTools and look uniform in light and dark themes
- [ ] 4.2 Check a post page (`layouts/PostLayout.tsx` header tags) renders the new chips without layout issues; verify visually in both themes

## 5. Verification

- [ ] 5.1 Compare home, `/posts` and one tag page at 320px, 768px and 1280px in light and dark: list column width unchanged, titles in Geist 600 identical across listings, summaries clamped at 3 lines with ellipsis, no horizontal scroll
- [ ] 5.2 Enable reduced motion (OS or DevTools rendering emulation) and confirm hover/focus changes apply without transitions
- [x] 5.3 Run a screen reader or the accessibility tree on a clamped card and confirm the full summary is exposed
- [ ] 5.4 Run `yarn lint` and the static build (`$env:EXPORT=1; $env:UNOPTIMIZED=1; yarn build`); verify both succeed, then restart `yarn dev` (the build overwrites `.next`)
