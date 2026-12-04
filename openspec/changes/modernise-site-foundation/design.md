## Context

See proposal.md for the motivation. Relevant current state:

- **Styling**: Tailwind v4 with an `@theme` block in `css/tailwind.css` that defines a `primary-*` blue scale and a `gray-*` scale. Components mix `primary-*` with raw `blue-*` (`app/Main.tsx`, `app/not-found.tsx`). Dark mode is class-based (`@custom-variant dark`) through `next-themes`, with `defaultTheme: 'light'`.
- **Fonts**: `app/layout.tsx` loads Inter and Space Grotesk through `next/font/google`. Space Grotesk is used only for the header wordmark (`font-space-grotesk`, which isn't defined in `@theme`, so it currently does nothing). Code blocks use `css/prism.css`.
- **Shell**: `RootLayout` wraps the header, main and footer in `SectionContainer` (`max-w-3xl xl:max-w-5xl`). The `<body>` has undefined `bg-dots-pattern*` classes and a `pl-[calc(100vw-100%)]` scrollbar hack. `components/LayoutWrapper.tsx` is unused.
- **Header**: a server component. Its sticky behaviour depends on `siteMetadata.stickyNav` (currently `false`), and it uses `backdrop-blur`. It has no active state because the server component can't read the pathname.
- **Mobile nav**: Headless UI `Dialog` plus `body-scroll-lock`. It covers the full screen and its toggle button has no `aria-expanded`.
- **Search**: kbar through `pliny/search`, triggered by `SearchButton`. It's kept as-is.
- **Bugs to fix along the way**: `app/sitemap.ts` lists `/blog` (should be `/posts`) and leaves out `/about`. The "All Posts" link in `layouts/ListLayoutWithTags.tsx` points to `/blog`.
- **Constraints**: static export to GitHub Pages (`EXPORT=1 UNOPTIMIZED=1`, so no middleware and no server redirects), yarn only, no test suite. Verification is a successful build plus manual checks.

## Goals / Non-Goals

**Goals:**

- A token layer that later changes (topics, reading experience) can build on without touching raw colours.
- Navigation that is correct for every existing route, with no URL changes.
- Shared components small enough to adopt one page at a time.

**Non-Goals:**

- Redesigning individual page content (home hero, About copy, post layouts). Only the shared chrome and the card and list presentation change.
- Article body typography, Prism theme overhaul, table of contents and reading progress (the reading-experience change).
- Changing the search provider or behaviour.

## Decisions

### D1. Tokens as CSS custom properties, mapped into Tailwind `@theme`

Define semantic variables (`--bt-bg`, `--bt-surface`, `--bt-border`, `--bt-fg`, `--bt-muted`, `--bt-accent`, `--bt-accent-hover`, `--bt-accent-fg`, `--bt-ring`) on `:root` and override them under `.dark`. Expose them to Tailwind through `@theme inline` (for example `--color-bg: var(--bt-bg)`), so utilities like `bg-bg`, `text-muted`, `border-border` and `text-accent` switch themes automatically, without `dark:` pairs everywhere.

- Keep the existing `primary-*` scale, retuned so it's derived from the accent hue. MDX content, pliny components and `prose` overrides still reference `primary-*`, and keeping it avoids churn there.
- _Alternative considered_: keep using raw scales with `dark:` variants. Rejected because it's the current problem: every component re-decides its colours.

### D2. Palette and accent

Neutrals use Tailwind's `zinc` (cool and nearly achromatic, close to the GitHub/Vercel feel). Light: `bg` white, `surface` zinc-50, `border` zinc-200, `fg` zinc-900, `muted` zinc-600. Dark: `bg` zinc-950, `surface` zinc-900, `border` zinc-800, `fg` zinc-100, `muted` zinc-400.
Accent: a single teal-blue around `oklch(0.55 0.13 230)` in light mode and a lighter step around `oklch(0.75 0.12 230)` in dark mode. Both are checked for ≥ 4.5:1 against `bg` and `surface` during implementation. The final hue is a one-variable change (see Open Questions).

### D3. Fonts

Use **Inter** for UI and body text, since it's already loaded. Replace Space Grotesk with **JetBrains Mono** for code (`--font-mono`), loaded through `next/font/google`. The wordmark uses Inter at a heavier weight with tight tracking.

- _Alternative_: Geist Sans and Geist Mono (the Vercel look). Rejected for now because it adds a package and Inter is already in place. It's easy to swap later through `--font-sans` and `--font-mono`.

### D4. Layout containers

`SectionContainer` becomes the single page container: `max-w-5xl` with responsive padding (`px-4 sm:px-6 lg:px-8`), used by the header, main and footer. Add a `max-w-prose`-based reading width (about 70ch) as a utility class (`.bt-reading`) for later use by article bodies. Remove the scrollbar-padding hack and use `scrollbar-gutter: stable` on `html` instead.

### D5. Theming

Set `siteMetadata.theme = 'system'`. `ThemeProvider` keeps `attribute="class"` and `enableSystem`, and adds `disableTransitionOnChange` so a theme switch doesn't animate every colour. `next-themes` already injects the pre-paint script, which prevents a flash of the wrong theme. `ThemeSwitch` keeps the Headless UI Light/Dark/System menu, restyled with tokens and lucide icons. Giscus already has `theme`/`darkTheme`, so it needs no change.

### D6. Active navigation via a small client component

Keep `Header` a server component. Extract a `'use client'` `NavLinks` component that calls `usePathname()` and computes `isActive(href)`: `href === '/'` matches exactly, and any other `href` matches `pathname === href || pathname.startsWith(href + '/')`. Both the desktop nav and `MobileNav` use it. Paths come from `headerNavLinks.ts` and stay unprefixed: `next/link` applies any base path itself.

### D7. Nav data

`data/headerNavLinks.ts` becomes `Home /`, `Articles /posts`, `Topics /tags`, `Speaking /speaking`, `Projects /projects`, `About /about`. The footer reads the same list, minus Home, for its section links, so the two can't drift.

### D8. Sticky header without glassmorphism

`sticky top-0 z-50` with `bg-bg` (solid) and a bottom `border-border`. Header height is about 64px. Add `scroll-padding-top` on `html` so in-page anchor links aren't hidden under the header. The `stickyNav` flag stays in `siteMetadata` but is set to `true`, keeping the starter's config contract.

### D9. Mobile menu

Keep Headless UI `Dialog`, which provides the focus trap, Escape handling and focus return. The menu button shows below `lg` (1024px): six nav items plus search and the theme toggle overflow one row at tablet widths. Use a right-side sheet (`w-full max-w-xs`) rather than full-screen, with a solid `bg-surface`. Changes:

- Add `aria-expanded` and `aria-controls` to the toggle.
- Close on route change through a `usePathname` effect, which also covers links opened with a modifier key.
- Drop `body-scroll-lock`, because Headless UI v2 `Dialog` already locks scroll. Remove the dependency if nothing else uses it.
- Use lucide `Menu` and `X` icons.

### D10. Icons

Add `lucide-react` (tree-shakeable, consistent 1.5–2px stroke). Use it for UI icons (menu, close, sun, moon, monitor, search, rss, arrow-right, external-link, calendar, map-pin). Keep `components/social-icons` for brand marks (GitHub, LinkedIn), because lucide's brand icons are deprecated.

- _Alternative_: Heroicons. Either works. Lucide was chosen for its wider set (rss, presentation, etc.) and a closer match to the GitHub/Vercel visual language.

### D11. Component set

New files under `components/ui/`:

- `Button.tsx`: `variant: 'primary' | 'secondary'`, `size: 'sm' | 'md'`. Renders `Link` when `href` is given and `<button>` otherwise.
- `TextLink.tsx`: accent-coloured link with an underline-on-hover style.
- `CardShell` (inside `Card.tsx`): the shared surface (`bg-surface border-border rounded-lg p-5`, hover `border-accent/40` plus `shadow-sm`).
- Variants `ArticleCard`, `ProjectCard` and `SpeakingCard`, each built on the shell.
- Single link target: the title is the link, stretched over the card with an `after:absolute after:inset-0` overlay. Tag links sit above the overlay (`relative z-10`) so they stay clickable.

The existing `Card.tsx` export becomes `ProjectCard`, and the old import is updated in `app/projects/page.tsx`.

### D12. Motion

Use one token, `--bt-duration: 150ms`, with an `ease-out` timing function. Add a global `@media (prefers-reduced-motion: reduce)` rule that sets `transition-duration` and `animation-duration` to `0.01ms` on all elements and turns off `scroll-behavior: smooth`. Remove `hover:scale-[1.01]`, the 500ms transitions and the expanding top bar on home cards.

### D13. Focus and skip link

Use a global `:focus-visible { outline: 2px solid var(--bt-ring); outline-offset: 2px }` that applies to all interactive elements (replacing the current rule, which only covers `a` and `button`). Add a skip link as the first child of `<body>`: `sr-only focus:not-sr-only`, targeting `<main id="main-content" tabIndex={-1}>`.

### D14. Section pages data

- `data/speakingData.ts`: `interface Talk { title; event; date: 'YYYY-MM-DD'; location?; description?; links?: { slides?; recording?; event? } }`. The page sorts entries by date, newest first.
- `data/projectsData.ts`: keeps its `Project` shape and is emptied of placeholders.
- Both pages share an `EmptyState` component and use `genPageMetadata`.
- `app/sitemap.ts` route list becomes `['', 'posts', 'tags', 'speaking', 'projects', 'about']`.

## Risks / Trade-offs

- **pliny components** (kbar modal, newsletter form) **carry their own `gray-*` and `primary-*` classes**, so they may not perfectly match the new neutrals. → `primary-*` is retuned to the accent and `gray-*` is aliased to the zinc values in `@theme`, so pliny output inherits the new palette.
- **Retuning the `gray-*` and `primary-*` scales changes the look of existing post layouts** (`PostLayout`, etc.) before the reading-experience change. → Acceptable and intended (consistency), but check one long post in both themes before merging.
- **The sticky header can cover anchor targets** (heading links, footnotes). → Use `scroll-padding-top` on `html` (D8).
- **The stretched-link card pattern can make the summary text unselectable**. → Accepted, a common trade-off. Tags stay interactive through z-index.
- **Removing `body-scroll-lock`**: if Headless UI doesn't lock scroll on iOS Safari, background scroll can leak. → Test on a mobile viewport, and keep the dependency if needed.
- **No automated tests** → Each sprint section in tasks.md ends with a build check plus a manual checklist, including a contrast check with browser devtools.

## Migration Plan

Implement on the `v2` branch in sprint order (tasks.md sections 1–3). Each section leaves the site buildable. No URL, content or frontmatter migration is needed. To roll back, revert the branch merge. Nothing persists beyond the visitor's theme choice in `localStorage`, which `next-themes` keeps compatible.

## Open Questions

- Final accent hue. The teal-blue default is in D2, and it's a single-variable change. If you have an existing brand colour or logo colour, it can be used instead without affecting the specs or tasks.
- Whether to keep the newsletter form (pliny/buttondown) in the footer. It isn't currently rendered, and this change leaves it out.
