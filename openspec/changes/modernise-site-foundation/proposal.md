## Why

BinaryTrails still looks and behaves like the tailwind-nextjs-starter-blog template it came from. Styles are hard-coded per component (`blue-600` in one place, `primary-600` in another), the header isn't sticky, the nav labels don't match the site's sections ("All Posts", "Tags"), and the Projects page still shows template placeholders. This change builds a consistent visual and navigation foundation (sprints 1–3 of the BinaryTrails Modernisation Backlog). Later work on content discovery and the reading experience can then build on shared tokens and components instead of one-off styles.

## What Changes

**Sprint 1: Visual foundation**

- Introduce a design-token layer in `css/tailwind.css`: semantic colour roles (background, surface, border, text, muted text, accent) for light and dark, a type scale, spacing rhythm, radii, shadows and transition durations.
- Replace the current palette with a neutral, minimal palette and a single distinctive accent colour, defined in one place.
- Standardise fonts: one sans family for UI and body, one monospace family for code. Set a clear heading hierarchy and a readable measure.
- Define standard page-width and section-spacing containers (`SectionContainer` plus a narrower reading width).
- Light/dark mode defaults to the system preference, with a manual Light/Dark/System toggle. The setting persists and doesn't flash the wrong theme on load. (Today the default is forced to `light`.)
- Remove leftover template styling (undefined `bg-dots-pattern*` classes, the `ai-title` decorations, the unused `LayoutWrapper`).

**Sprint 2: Site navigation**

- Primary navigation becomes **Home | Articles | Topics | Speaking | Projects | About**.
  - "Articles" links to the existing `/posts` URLs. **Posts URLs are not renamed**, so existing links, RSS, the sitemap and giscus threads (which are mapped by pathname) are preserved.
  - "Topics" links to the existing `/tags` index for now. Grouping articles into curated topics is deferred to the content-discovery change.
- The nav highlights the current section, including nested routes such as `/posts/...` and `/tags/...`.
- Clean, sticky header: logo and wordmark linking home, the primary nav, search, and the theme toggle. It uses a solid background, not glassmorphism.
- An accessible mobile menu: a focus-trapped dialog that closes on Escape or after navigating, with a visible current-page state.
- A consistent footer with copyright, social links (GitHub, LinkedIn, RSS) and links to the main sections.
- New `/speaking` page, and the Projects page made real. Both are driven by typed data files (`data/speakingData.ts`, `data/projectsData.ts`) and show a tidy empty state until entries exist. The template placeholder projects are removed.

**Sprint 3: Reusable components**

- Standardised card components (article, project, speaking) sharing one surface style and a subtle hover state. The home page and article list adopt the article card.
- Button (primary, secondary) and text-link styles, used across pages (for example "All articles →" and the 404 call to action).
- One minimal icon library (`lucide-react`) replaces the ad-hoc inline SVGs in the header, theme switch and mobile nav. Brand social icons stay as they are.
- Short, consistent transitions on hover and focus that respect `prefers-reduced-motion`. Remove the scale-on-hover and the 500 ms transitions.
- Accessibility baseline: WCAG AA contrast for text and interactive elements in both themes, a visible keyboard focus ring on every interactive element, and a skip-to-content link.

**Out of scope (follow-up changes):** curated topics, tag consolidation, search and filtering improvements, breadcrumbs, related articles, article typography and code blocks, table of contents, reading progress, back-to-top and a 404 redesign. The 404 page only adopts the new button style here.

## Capabilities

### New Capabilities

- `design-system`: design tokens (colour roles, typography, spacing, radii, shadows, motion), light/dark theming, page layout widths and responsive breakpoints.
- `site-navigation`: the primary navigation structure, active-state highlighting, sticky header, logo link, mobile menu and footer navigation.
- `ui-components`: shared card, button, link and icon components, interaction states, and the accessibility baseline they must meet.
- `section-pages`: data-driven Speaking and Projects pages, including their empty states.

### Modified Capabilities

<!-- None: openspec/specs/ is empty. -->

## Impact

- **Styles**: `css/tailwind.css` (tokens and theme), with minor cleanup in `css/prism.css` to use the token colours.
- **Layout and shell**: `app/layout.tsx` (fonts, body classes, skip link), `app/theme-providers.tsx`, `components/SectionContainer.tsx`. `components/LayoutWrapper.tsx` is removed (unused).
- **Navigation**: `components/Header.tsx`, `components/MobileNav.tsx`, `components/ThemeSwitch.tsx`, `components/Footer.tsx`, `data/headerNavLinks.ts`, and a new client `NavLinks` component for the active state.
- **Components**: `components/Card.tsx` and new card variants, new `Button` component, `components/Link.tsx`, `components/Tag.tsx`.
- **Pages**: `app/Main.tsx`, `layouts/ListLayoutWithTags.tsx` (adopts the article card and styles only, no behaviour changes), `app/projects/page.tsx`, new `app/speaking/page.tsx`, `app/not-found.tsx` (button only).
- **Data**: `data/siteMetadata.js` (`theme: 'system'`, `stickyNav: true`, a real description), `data/projectsData.ts`, new `data/speakingData.ts`.
- **Dependencies**: adds `lucide-react` through yarn. No other new runtime dependencies.
- **Unchanged**: post URLs (`/posts/...`), tag URLs, MDX content, frontmatter schema, RSS, sitemap, and the GitHub Pages static export.
