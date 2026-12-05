## Why

The About page is doing three jobs at once: profile, a bullet list of skills, and a stale "Recent Talks" list. The full talk list lives only on the GitHub profile README, and the site's own `/speaking` page is hidden and empty. Splitting talks into a proper Events page lets About become a short, profile-led introduction, and gives speaking and community work a home that is easy to keep current.

## What Changes

- **Navigation:** the primary navigation becomes Home | Blog | Events | About, followed by Search and the theme toggle. Events sits before About so About stays the last content section. The footer section links follow the same list.
- **About page redesign:**
  - (P1) A profile-led hero: a larger photo (160–180px), name, professional title, a natural introduction, and GitHub, LinkedIn and Email links.
  - (P1) Remove the "Recent Talks" section. Talks move to Events.
  - (P2) "What I Do" as a two-column grid: AI & Agent Engineering; Software & Cloud Architecture; Technical Leadership; Speaking & Knowledge Sharing.
  - (P2) A short "About BinaryTrails" section: why the blog exists, the technologies and topics it covers, what readers can expect, and a link to the articles.
- **New Events page at `/events`:**
  - (P1) A clean, chronological list (not large cards). Each row shows the event, type, topic, date and resources.
  - (P1) Seeded with the 12 talks and workshops from the GitHub profile (2025–2026, year-only dates), plus "Melb.NET .NET Conf 2026 Afterparty: Building Agentic UI with .NET 11" (December 2026).
  - (P2) Resource links per event: Slides, Demo, Recording, Event page, showing only those that exist.
  - (P3) Grouping under year headings ("2026", "2025"), most recent first, with no Upcoming/Past split (author decision, replacing the earlier Upcoming/Past grouping).
- **BREAKING (minor):** `/speaking` is removed and replaced by `/events`. The page was never linked from the navigation, so there are no known inbound links. It is dropped from the sitemap.

## Capabilities

### New Capabilities

- `events-page`: the `/events` page, the event entry fields, date display, year grouping and resource links.
- `about-page`: the structure and content of the `/about` page (hero, What I Do, About BinaryTrails).

### Modified Capabilities

- `site-navigation`: the primary navigation order and items change to Home, Blog, Events, About, and the footer section links change to match. This updates the requirement defined in the unarchived `modernise-site-foundation` change.
- `section-pages`: the "Speaking page" requirement is removed (replaced by `events-page`). The empty-state and static-export requirements now cover the Projects page only.

## Impact

- **Data:** `data/headerNavLinks.ts`, `data/authors/default.mdx`, `data/speakingData.ts` (replaced by `data/eventsData.ts`), new `data/aboutData.ts`.
- **Pages:** `app/about/page.tsx`, `app/speaking/` (removed), new `app/events/page.tsx`, and `app/sitemap.ts`.
- **Components and layouts:** `layouts/AuthorLayout.tsx` (rewritten), `components/Card.tsx` (`SpeakingCard` removed), a new event-row component, and new date helpers under `lib/`.
- **No new dependencies.** The static export to GitHub Pages is unchanged apart from the route swap.
- **Spec ordering:** archive `modernise-site-foundation` before this change, so that the `site-navigation` and `section-pages` deltas apply to main specs that exist.
