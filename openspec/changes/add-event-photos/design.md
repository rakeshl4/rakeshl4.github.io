## Context

See proposal.md (Why). The current state comes from `restructure-about-and-events`, including its redesign revision:

- `data/eventsData.ts` exports `SiteEvent[]`.
- `components/EventRow.tsx` renders a three-column grid from `sm` up: date and type, then details and resources, then an image area. Below `sm` it stacks.
- **Static export:** with `UNOPTIMIZED=1`, `next/image` serves the original file at its full size.
- `components/Image.tsx` wraps `next/image` and adds `BASE_PATH`.
- `components/Link.tsx` opens external URLs in a new tab with `rel="noopener noreferrer"`.

## Goals / Non-Goals

**Goals:**

- One small, consistent image per event, which adds visual weight to the right of the row and links somewhere useful.
- Adding an image is a data-only edit.
- The page stays light without image optimisation.

**Non-Goals:**

- No full-size image view, lightbox, gallery or multiple photos per event (superseded by the author's design brief).
- No build-time image processing or new dependencies.
- No hotlinking: images are copied into the repo.

## Decisions

### D1. Data shape: one `thumbnail` per event

```ts
export interface EventThumbnail {
  src: string // '/static/images/events/<event-slug>/thumbnail.jpg'
  alt: string // required, non-empty
}
// SiteEvent gains: thumbnail?: EventThumbnail
```

- Alternative considered: the earlier `photos: { src, alt, thumb }[]` with a full-size view. It was dropped when the brief changed the image's job, from a gallery to a visual anchor that links to the recording or event page.

### D2. Image files

- `public/static/images/events/<event-slug>/thumbnail.jpg`: 480×270 JPEG at quality 82, about 20–30 KB. That is sharp at 160×90 on 2× screens and at full width on mobile.
- Images are cropped to 16:9 from the source, using a per-image focal point. They are re-encoded, which also strips any metadata.
- **Sources (author request):**
  - YouTube `maxresdefault` thumbnails for events with recordings;
  - the `og:image` of the LinkedIn post or Meetup event page otherwise.
  - Generic platform images (Reactor's brand card, LinkedIn's default image) are skipped, and those events get the placeholder.

### D3. Rendering in `EventRow`

- If there is an image and at least one resource, the image is wrapped in `Link` to the first resource in order (Recording, Event page, Slides, Demo, GitHub).
  - The `img` alt is the description, plus `sr-only` text " – watch the recording for {topic} (opens in a new tab)", which varies by target.
  - Hover: border to `accent/60` and image opacity to 90%. No scaling, following the site convention.
- If there is an image but no resource, the image is shown unlinked in the same frame.
- If there is no image, a fallback tile of the same size is shown. It has a solid border, a soft accent gradient (`from-accent/15 via-accent/5 to-surface`), and an accent event-type icon (Mic, Presentation, MonitorPlay), with no text label. It is `aria-hidden` and hidden below `sm`.
- The frame is `sm:self-center`, so images stay vertically centred in rows with long titles. Rows use `py-5`, with `mt-2` above the links (compact pass, author feedback).
- The frame is `aspect-video rounded-control border overflow-hidden`. Its width comes from the grid column: 8rem at `sm`, 10rem at `lg`, and up to 20rem when stacked. The image uses `object-cover` and `loading="lazy"`.

### D4. Build-time validation

`app/events/page.tsx` throws `Event "<event>: <topic>" has a thumbnail with no alt text` if a thumbnail's `alt` is blank after trimming. This is the same fail-the-build approach as `parseEventDate`.

## Risks / Trade-offs

- [Third-party images (Reactor and Meetup banners, YouTube title cards) reused on the site] → The author confirms they are comfortable reusing them. Each image can be swapped by replacing a single file.
- [The image link duplicates the first resource link in the tab order] → Accepted, so the image stays clickable and keyboard-reachable as the brief asks. Its accessible name says where it goes.
- [The headless screenshot tool can't render below about 500px] → Mobile is checked by hand in browser device mode.

## Migration Plan

1. Archive `restructure-about-and-events`, then this change.
2. Run the static build, and check that `out/static/images/events/*/thumbnail.jpg` exist and resolve.
3. Rollback: revert the commit.
