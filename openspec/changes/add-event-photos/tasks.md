## 1. Prerequisite

- [ ] 1.1 Confirm `restructure-about-and-events` is applied and archived. Verify: `openspec list` no longer shows it as active, `openspec/specs/events-page/spec.md` exists, and `components/EventRow.tsx` exists.

## 2. Data

- [x] 2.1 In `data/eventsData.ts`, add `EventThumbnail` and an optional `thumbnail` on `SiteEvent` (design D1), with the sizing guideline in a comment. Verify: `yarn tsc --noEmit` passes.
- [x] 2.2 Add the build-time alt-text check (D4). Verify: temporarily blanking an `alt` makes the page fail with an error naming the event. Restore it afterwards.

## 3. Image column

- [x] 3.1 Render the image area in `components/EventRow.tsx` (D3): a linked 16:9 image to the first resource, an unlinked image if there is no resource, and a same-size fallback tile (gradient, type icon and label) from `sm` up, with the frame vertically centred. Verify on `/events` in `yarn dev`:
  - the AI Genius 4 and Copilot rows show fallback tiles the same size as the images at 1280px, and images stay centred in rows with wrapped titles;
  - image links go to the Recording or Event page;
  - the accessibility tree shows each description and destination.
- [ ] 3.2 Check layout and focus by hand at 360px (browser device mode), 768px and 1280px, in light and dark themes. Verify:
  - images are 160×90 at 1280px and 128×72 at 768px, and full-width (max 320px) at the bottom of the stacked row at 360px;
  - there is no horizontal scroll;
  - tabbing shows a visible focus ring on images and links;
  - hover feedback appears on images and links.

## 4. Content and docs

- [x] 4.1 Add a row to the "Where things live" table in `AGENTS.md` for event images, with the size guideline. Verify: prettier leaves the file unchanged.
- [x] 4.2 Source images (D2): YouTube thumbnails for the 3 recordings, and LinkedIn or Meetup `og:image` for 7 more. Crop them to 480×270 and write descriptions. Verify: 10 `thumbnail.jpg` files exist, and each one is referenced in `eventsData.ts` with an alt text.

## 5. Final check

- [x] 5.1 Run `EXPORT=1 UNOPTIMIZED=1 yarn build`. Verify:
  - it succeeds;
  - `out/events.html` references 10 `thumbnail.jpg` files, and all of them exist under `out/static/images/events/`.
    Stop `yarn dev` first, and restart it afterwards (see the memory note on leftover node processes).

## Notes

- 1.1: `restructure-about-and-events` is implemented in the working tree but not archived yet, because its visual check (7.2) is still open. Archive both in order before syncing specs.
- The scope was revised on 2026-12-05 by the author's design brief: one linked thumbnail per event instead of a photo strip with a full-size view.
