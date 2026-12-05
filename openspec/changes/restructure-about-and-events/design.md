## Context

See proposal.md (Why). Current state:

- **Navigation:** `data/headerNavLinks.ts` lists Home, Blog (`/posts`) and About, plus commented-out Speaking and Projects entries. `components/Footer.tsx` reuses this list minus Home. `components/MobileNav.tsx` and `NavLinks.tsx` read the same list, so changing the data file updates all three.
- **About:** `app/about/page.tsx` renders `layouts/AuthorLayout.tsx`. The layout has a profile card in a 3/9 xl grid (128px avatar, `h-32 w-32`) and the MDX body as prose. The MDX body (`data/authors/default.mdx`) holds "About Me", "What I Do" bullets and "Recent Talks". The author frontmatter already has `email`, `github`, `linkedin`, `avatar` and `occupation`.
- **Speaking:** `app/speaking/page.tsx` sorts `data/speakingData.ts` (empty) and renders `SpeakingCard` (`components/Card.tsx`) in a two-column card grid. `app/sitemap.ts` hard-codes `'speaking'` in its route list.
- **Talk data source:** the GitHub profile README, "Speaking & Conferences" section. It has 12 entries, grouped by year (2026: 5, 2025: 7), with no months and one link each: YouTube, Meetup, Microsoft Reactor or LinkedIn posts.
- **Constraints:** static export (`EXPORT=1`) to GitHub Pages, so there are no server redirects and no runtime date logic beyond build time. Tailwind v4 semantic tokens (`bg-surface`, `border-border`, `text-fg`, `text-muted`, `text-accent`, `rounded-card`). `components/Link.tsx` already opens external URLs in a new tab with `rel="noopener noreferrer"`.

## Goals / Non-Goals

**Goals:**

- Events data is plain TypeScript with partial dates, editable without touching page code.
- Date parsing, formatting, sorting and year grouping live in one small module of pure functions.
- The About page structure is owned by the layout. The copy lives in data and MDX files, so wording changes don't need component edits.

**Non-Goals:**

- No per-event detail pages, filtering, tags or calendar (ICS) export.
- No redesign of Home, Blog or Projects. Projects stays unlinked from the nav.
- No looking up exact dates for the GitHub talks. They stay year-only (user decision).

## Decisions

### D1. Events data model: `data/eventsData.ts` replaces `speakingData.ts`

```ts
export type EventType = 'Conference Talk' | 'Meetup Talk' | 'Workshop' | 'Webinar' | 'Video'

export interface EventResources {
  slides?: string
  demo?: string
  recording?: string
  event?: string
}

export interface SiteEvent {
  event: string // e.g. 'Melb.NET Meetup'
  type: EventType
  topic: string // talk or workshop title
  date: string // 'YYYY' | 'YYYY-MM' | 'YYYY-MM-DD'
  location?: string
  resources?: EventResources
}
```

- The interface is named `SiteEvent`, not `Event`, to avoid shadowing the DOM `Event` type.
- `date` is a string with precision implied by its length, not three numeric fields. It stays readable in the data file and sorts lexically within the same precision.
- Seed data: the 12 GitHub entries with year-only dates. Each link maps to `recording` (YouTube) or `event` (Meetup, Reactor, LinkedIn post). Event name and topic are split from titles like "Melb.NET Meetup | Practical Introduction to …". Where the README names no organiser, the event name is a descriptive label (for example "App-in-a-Day Workshop").
- The README's "Building Agentic UIs with .NET 11 and AG-UI" (YouTube) is the afterparty talk, so the two are one entry: `date: '2026-12'`, `type: 'Conference Talk'`, `resources: { recording: <YouTube> }`. That gives 12 entries in total (author decision).
- Alternative considered: keep `Talk` and widen it. Rejected, because the field names (`title`, `links`) don't match the requested Event/Topic/Resources columns, and the data is empty anyway.

### D2. Date helpers in `lib/eventDates.ts`

- `parseEventDate(date)` returns `{ year, month?, day?, precision }` and throws on a malformed value. A bad date fails the build instead of rendering wrongly.
- `formatEventDate(date, locale)`:
  - year → "2025";
  - month → "December 2026", via `Intl.DateTimeFormat` with `{ month: 'long', year: 'numeric' }`, UTC;
  - day → "4 December 2026".
- `compareEventDates(a, b)` orders by the earliest instant of each period, giving ascending order. The page uses it reversed (newest first). `Array.prototype.sort` is stable, so equal dates keep data order.
- `groupByYear(items)` splits an already-sorted list into consecutive runs by year.
- All functions are pure, so they can be checked from a quick `node`/`tsx` one-liner. The project has no test suite.
- Alternative considered: put the logic inline in the page. Rejected, because it would mix rendering and rules and be harder to check.

### D3. Events page rendering

- `app/events/page.tsx` is a server component:
  - `genPageMetadata({ title: 'Events', … })`;
  - `PageHeader` with title "Events" and a one-line intro;
  - one `<section>` per year, newest first, each with an `<h2>` (the year, followed by a divider line) and an `<ol>` of `EventRow`.
  - `EmptyState` is shown when there is no data at all.
- New `components/EventRow.tsx` renders one `<li>`, with a divider (`border-border border-b`), not a card:
  - left column (`sm:w-36`): the `<time>` date and the type as a small muted label;
  - right column: the topic (`h3`, `text-fg font-semibold`), the event name and location (`text-muted`), and the resource links (`text-accent`, with an `ArrowUpRight` icon, as in the existing card link style).
  - Below `sm` the columns stack.
- Resource labels are fixed, in a fixed order: Slides, Demo, Recording, Event page. Each link includes `sr-only` text " for {topic}". `Link` handles new-tab behaviour.
- `SpeakingCard`, `talkLinkLabels` and the `Talk` import are removed from `Card.tsx`, along with any icon imports only they used (`Calendar`, `MapPin`). Check this, because `ProjectCard` may share them.
- Alternative considered: reuse `SpeakingCard` in a list. Rejected, because the user asked for a compact chronological layout, not large cards.

### D4. Year headings instead of Upcoming/Past

The author chose a single list under year headings, with no Upcoming/Past split. This removes the build-time "now" and its staleness between deploys. An event in the future simply appears at the top of its year.

- Alternative considered: Upcoming/Past sections, based on the build date. This was implemented first, then replaced at the author's request.

### D5. About page composition

- `layouts/AuthorLayout.tsx` is rewritten as a single-column stack within the site container (`space-y-12` / `space-y-16`), replacing the 3/9 grid:
  1. **Hero.**
     - At `sm` and up: avatar on the left, text on the right. Below `sm`: stacked and centred.
     - Avatar: `width={176} height={176}`, `h-44 w-44 rounded-full`, alt = author name.
     - Then the name as `h1`, the occupation, the MDX body rendered as the intro (prose), and the social icons in order GitHub, LinkedIn, Email.
     - `SocialIcon` already supplies the sr-only labels. Check that the mail icon label reads "Email", or wrap it.
  2. **What I Do.** An `h2` and a `grid gap-5 sm:grid-cols-2` of four bordered tiles (`bg-surface border-border rounded-card p-5`), each with a `lucide-react` icon, a title and a description. Items come from `data/aboutData.ts`. An item may carry an `href`: the Speaking item links to `/events`.
  3. **About BinaryTrails.** An `h2`, up to three paragraphs from `aboutData.ts`, and a `TextLink` ("Browse the articles →") to `/posts`.
- `data/authors/default.mdx` keeps only the introduction (1–2 paragraphs, first person). The "About Me" heading, the "What I Do" bullets and "Recent Talks" are deleted.
- Draft copy for `aboutData.ts`, based on the existing About text and post topics, for the user to review:
  - **AI & Agent Engineering:** designing and building AI agents and LLM-powered apps with Microsoft Agent Framework, Semantic Kernel and Azure AI.
  - **Software & Cloud Architecture:** 20+ years shaping .NET systems and scalable Azure solutions.
  - **Technical Leadership:** mentoring teams, setting direction and turning AI strategy into working software.
  - **Speaking & Knowledge Sharing:** talks and workshops at Melb.NET, DDD Melbourne, AgentCamp and Microsoft Reactor (link to Events).
  - **BinaryTrails:** started to write down what actually works when building with AI, beyond the demos. It covers AI agents, LLM apps, .NET and Azure. Readers can expect practical, code-first walkthroughs with working source.
- Alternative considered: keep everything in MDX with custom MDX components for the grid. Rejected, because grid markup in MDX is brittle and the section order is a spec requirement the layout should own.

### D6. Removing `/speaking`

Delete `app/speaking/` and `data/speakingData.ts`. In `app/sitemap.ts`, replace `'speaking'` with `'events'`.

- No redirect stub: static export can't issue HTTP redirects, and the page was never in the nav or the sitemap's linked content beyond the sitemap itself.
- Alternative considered: a meta-refresh page at `/speaking`. Rejected as unneeded.

### D7. Navigation data

`data/headerNavLinks.ts` becomes `[Home '/', Blog '/posts', Events '/events', About '/about']`. The stale comments about Speaking and Topics are removed, but the comment noting that `/projects` is hidden but built is kept. Header, mobile menu and footer all derive from this list, so no component changes are expected. Search and the theme toggle already follow the links in `Header.tsx`.

## Risks / Trade-offs

- [Year-only dates lose ordering within a year] → Within a year, data-file order decides. The seed data lists entries in the same order as the GitHub README (newest first), so the page shows the same order.
- [Spec base mismatch]: `site-navigation` and `section-pages` exist only in the unarchived `modernise-site-foundation` change. Main `openspec/specs/` is empty. → Archive `modernise-site-foundation` first, then this change, so the MODIFIED and REMOVED deltas resolve.
- [Copy quality]: the drafted About and What I Do text is a first pass. → Called out for the author to review during apply. Copy lives in data and MDX, so edits are cheap.
- [Unused imports after removing `SpeakingCard`] → ESLint runs in lint-staged and the build. Fix any warnings it reports.

## Migration Plan

1. Implement on a feature branch, not `main`. Pushing to `main` deploys.
2. Run the static build locally and confirm `out/events/index.html` exists and `out/speaking` does not.
3. Merge to `main`. GitHub Pages redeploys.
4. Rollback: revert the merge commit. There is no data or URL state outside the repo.

## Open Questions

- None.

## Revision: events row redesign (author brief, 2026-12-05)

The author supplied a design brief after the first implementation. These changes supersede D1–D3 where they differ:

- **Dates:** the GitHub entries now carry the real event dates. Exact dates come from the Meetup, Reactor and AgentCon pages. Month-only dates come from the LinkedIn or YouTube post date where the event page gives none. `formatEventDate` shows "Month Year" for month and day dates, and the year alone otherwise. `<time dateTime>` keeps the stored precision. "AgentConf 2025" is renamed "AgentCon 2025", as on its speaker card. New Breakpoint S5 Ep7 is dated January 2026 from its YouTube publish date (the README lists it under 2025).
- **Row layout:** a CSS grid in `EventRow`, with `sm:grid-cols-[7rem_1fr_8rem]` and `lg:grid-cols-[8rem_1fr_10rem]` (image 128×72 on tablet, 160×90 on desktop). Below `sm` the row stacks. Rows are separated by `border-border/70` dividers, and the last row has none.
- **Type badge:** a rounded-full, bordered, muted `text-xs` pill under the date (beside it on mobile).
- **Resources:** order Recording, Event page, Slides, Demo, GitHub (new `github` resource key), each with a lucide icon. Hover underlines the link.
- **Image:** owned by the `add-event-photos` change (single 16:9 thumbnail linked to the first resource; dashed placeholder from `sm` up when missing).
- **Later trims (author feedback):** the type badge, the intro line under "Events" and the location were removed from the page. The intro sentence is kept only as the page's meta description. `location` was removed from `SiteEvent`. Rows use `py-5`, and images are vertically centred.
