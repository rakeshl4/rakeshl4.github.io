## ADDED Requirements

### Requirement: Event thumbnail

An event MAY have one image: a thumbnail with a text description, used as its alternative text. An empty description SHALL NOT be allowed.

The image SHALL be shown in the row's image area (see "Event row layout"):

- at a consistent 16:9 size (about 160×90px on desktop, smaller on tablet, wider when stacked on mobile);
- with rounded corners, cropped to fill the area without distortion;
- loading lazily, so images further down the page are not downloaded until they are near the viewport.

When the event has a resource link, the image SHALL link to the first resource in resource order: the recording, otherwise the event page, otherwise the slides, demo or GitHub link. It SHALL open in a new tab like the other resource links. Its accessible name SHALL include the image description and say where the link goes. The image SHALL give subtle visual feedback on hover and a visible focus indicator.

From 640px wide, an event without an image SHALL show a deliberate fallback tile of the same size, with an icon for the event type, so rows stay aligned and the fallback looks as finished as an image. The image area SHALL be vertically centred in the row, including rows with long titles. Below 640px, an event without an image SHALL show no image area.

#### Scenario: Image links to the recording

- **WHEN** an event has an image and a recording link
- **THEN** activating the image opens the recording in a new tab

#### Scenario: Image links to the event page

- **WHEN** an event has an image and an event page, but no recording
- **THEN** activating the image opens the event page in a new tab

#### Scenario: Consistent image size

- **WHEN** a visitor views `/events` at 1280px width
- **THEN** every image and placeholder is the same 16:9 size, with rounded corners

#### Scenario: Event without an image

- **WHEN** an event has no image and a visitor views `/events` at 1280px width
- **THEN** its row shows a fallback tile of the same size, with a type icon and no text, in the image area, and the tile is hidden from assistive technology

#### Scenario: Missing description rejected

- **WHEN** an event's image has an empty description
- **THEN** the site build fails with an error naming the event
