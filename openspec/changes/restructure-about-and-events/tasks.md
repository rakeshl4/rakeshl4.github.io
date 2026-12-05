## 1. Events data and date helpers (P1)

- [x] 1.1 Create `lib/eventDates.ts` with `parseEventDate`, `formatEventDate`, `compareEventDates` and `groupByYear` (design D2). Verify with a `npx tsx -e` one-liner:
  - `formatEventDate('2026-12')` is "December 2026", `formatEventDate('2025')` is "2025", and `formatEventDate('2026-12-04')` is "4 December 2026";
  - `parseEventDate('2026-13')` throws.
- [x] 1.2 Create `data/eventsData.ts` with the `SiteEvent`, `EventType` and `EventResources` types (D1). Seed it with:
  - the GitHub "Speaking & Conferences" entries (2026: 5, 2025: 7), with year-only dates, in README order, each link mapped to `recording` or `event`;
  - the README's "Building Agentic UIs with .NET 11 and AG-UI" talk is the afterparty talk: it becomes the single "Melb.NET .NET Conf 2026 Afterparty" / "Building Agentic UI with .NET 11" entry, dated `2026-12`, with the YouTube link as `recording` (author decision).
    Verify: `yarn tsc --noEmit` passes and the file has 12 entries.

## 2. Events page (P1)

- [x] 2.1 Create `components/EventRow.tsx` (D3), showing date (`<time>`), type, topic, and event name with location. Verify: it renders in the page from 2.2 with all four fields visible.
- [x] 2.2 Create `app/events/page.tsx`: metadata title "Events", `PageHeader` with a one-line intro, the events listed with `EventRow`, and `EmptyState` when the data is empty. Verify: `yarn dev` and `http://localhost:3000/events` lists all 12 events. Temporarily emptying the array shows the empty state with a "Browse articles" link.
- [x] 2.3 Remove `/speaking`:
  - delete `app/speaking/` and `data/speakingData.ts`;
  - remove `SpeakingCard`, `talkLinkLabels`, the `Talk` import, and any icons now unused, from `components/Card.tsx`;
  - change `'speaking'` to `'events'` in `app/sitemap.ts`.
    Verify: `git grep -i "speakingData\|SpeakingCard\|'speaking'"` returns nothing outside `openspec/`, and `yarn lint` is clean.

## 3. Navigation (P1)

- [x] 3.1 Set `data/headerNavLinks.ts` to Home `/`, Blog `/posts`, Events `/events`, About `/about`. Remove the stale Speaking and Topics comments, and keep the note that `/projects` is hidden (D7). Verify at 1280px:
  - the header shows Home, Blog, Events, About, then search and theme;
  - at 360px the mobile menu shows the same four in order;
  - the footer shows Blog, Events, About;
  - Events is highlighted with `aria-current="page"` on `/events`.

## 4. About page: hero and talk removal (P1)

- [x] 4.1 Trim `data/authors/default.mdx` to a 1–2 paragraph first-person introduction. Delete the "About Me" heading, the "What I Do" bullets and "Recent Talks". Verify: the file contains no `##` headings and no talk names.
- [x] 4.2 Rewrite `layouts/AuthorLayout.tsx` as a single-column stack, with the hero first (D5):
  - 176px circular avatar (`h-44 w-44`), with alt = author name;
  - name as `h1`, then the occupation and the MDX intro;
  - GitHub, LinkedIn and Email links.
    The hero stacks and centres below `sm`. Verify on `/about`:
  - the avatar measures 176×176 in devtools;
  - a screen reader or accessibility tree shows "GitHub", "LinkedIn" and "Email" link names;
  - Email is a `mailto:` link;
  - there is no "Recent Talks" text.

## 5. About page: What I Do and About BinaryTrails (P2)

- [x] 5.1 Create `data/aboutData.ts` containing:
  - the four What I Do items (title, description, icon, optional `href`), with Speaking & Knowledge Sharing linking to `/events`;
  - the About BinaryTrails paragraphs (at most 3), using the draft copy in design D5.
    Verify: `yarn tsc --noEmit` passes.
- [x] 5.2 Render the What I Do section in `AuthorLayout` as `grid gap-5 sm:grid-cols-2` tiles, then the About BinaryTrails section with a link to `/posts`. Verify on `/about`:
  - two columns at 1280px and one column at 360px;
  - the Speaking tile links to `/events`;
  - the articles link goes to `/posts`;
  - the section order is Hero, What I Do, About BinaryTrails.
- [x] 5.3 Ask the author to review the drafted About, What I Do and BinaryTrails copy, and apply their edits. Verify: the author confirms the wording.

## 6. Event resources and grouping (P2/P3)

- [x] 6.1 Add resource links to `EventRow` (P2): Slides, Demo, Recording, Event page, in that order, showing only those present. Each link has `sr-only` " for {topic}" text and an `ArrowUpRight` icon. Verify on `/events`:
  - a YouTube-only event shows just "Recording";
  - an event with no resources (temporarily remove one entry's links) shows no links and no placeholder;
  - external links open in a new tab with `rel="noopener noreferrer"`.
- [x] 6.2 Group events in `app/events/page.tsx` (P3) under year headings, using `compareEventDates` (reversed) and `groupByYear`. Do not add Upcoming/Past sections (D4). Verify:
  - `/events` shows "2026" (the afterparty first, then the year-only 2026 events in data order), then "2025";
  - the page has no "Upcoming" or "Past" text.

## 7. Final check

- [x] 7.1 Run `EXPORT=1 UNOPTIMIZED=1 yarn build` and confirm:
  - it succeeds;
  - `out/events.html` exists, and no `out/speaking*` output does (the site exports with `trailingSlash: false`);
  - `out/sitemap.xml` lists `/events` and not `/speaking`.
    Restart `yarn dev` afterwards, because the build overwrites `.next`.
- [ ] 7.2 Check `/`, `/events` and `/about` manually at 360px, 768px and 1280px in light and dark themes. Verify: no horizontal scroll and legible contrast throughout. Keyboard-tab through the nav, the social links and the event resource links, with visible focus rings.
