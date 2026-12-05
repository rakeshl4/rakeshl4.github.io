## Why

The Events page (added by `restructure-about-and-events`) lists talks and workshops as text rows. Photos from the day (the speaker on stage, the audience, the workshop room) show the community side of the work in a way a title can't. They also make the page more than a list of links. The site has nowhere to put them yet.

## What Changes

- **One image per event (optional):** an event in the events data file can have a thumbnail image with a description (alt text). The images come from the event's own sources where possible (YouTube recording thumbnails, LinkedIn and Meetup event images), or are supplied by the author.
- **Right-hand image column:** the image sits to the right of the event details, at a consistent 16:9 size (about 160×90px), with rounded corners. This uses the row's empty right side and keeps the list compact (author's design brief).
- **Linked image:** selecting the image opens the event's recording, or its event page if there is no recording. It does not open a full-size image view. There is no lightbox and no client-side JavaScript.
- **Missing images:** from 640px wide, events without an image show a neutral placeholder of the same size, so rows stay aligned.
- **Image files** live in the repo at `public/static/images/events/<event-slug>/thumbnail.jpg`, pre-sized to 480×270, because the static export does not optimise images.
- No new dependencies.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `events-page`: adds an "Event thumbnail" requirement covering an optional image per event, its size and placement, its link target, alt text, and the placeholder for events without one. Existing requirements are unchanged. This capability is introduced by the unarchived `restructure-about-and-events` change, so that change must be archived first.

## Impact

- **Data:** `data/eventsData.ts`. The `SiteEvent` interface gets an optional `thumbnail` field.
- **Components:** `components/EventRow.tsx` renders the image column.
- **Assets:** new folder `public/static/images/events/`. Ten images are taken from the events' public pages.
- **Docs:** a short note in `AGENTS.md` ("Where things live") on where event images go and how to size them.
- **Ordering:** implement after `restructure-about-and-events` is applied and archived.
