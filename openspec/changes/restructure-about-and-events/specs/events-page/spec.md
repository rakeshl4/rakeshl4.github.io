## Purpose

Defines the BinaryTrails Events page: a chronological, data-driven record of the author's talks, workshops and community activities, grouped by year.

## ADDED Requirements

### Requirement: Events page

The site SHALL serve an Events page at `/events`, with the title "Events" and no introduction line. It SHALL list events from a site data file, so events are added by editing data, not page code. The page SHALL use a compact chronological list layout (one row per event, separated by subtle dividers), not a card grid.

#### Scenario: Events page reachable

- **WHEN** a visitor selects Events in the navigation
- **THEN** the `/events` page opens and lists the events from the data file

### Requirement: Event fields

Each event SHALL have an event name, a type (one of: Conference Talk, Meetup Talk, Workshop, Webinar, Video), a topic and a date. Each event MAY have resource links. Every event row SHALL show the topic, event name and date. The topic SHALL be the row's most prominent text. The row SHALL NOT show the event type or a location (author decision); the type is used only to choose the fallback image icon.

#### Scenario: Row shows all fields

- **WHEN** the data file contains the event "Melb.NET .NET Conf 2026 Afterparty", type "Conference Talk", topic "Building Agentic UI with .NET 11", date December 2026
- **THEN** its row shows the topic, the event name and "December 2026", and does not show "Conference Talk"

### Requirement: Date precision

An event date SHALL be given as a year (`YYYY`), a month (`YYYY-MM`) or a day (`YYYY-MM-DD`), using the actual event date where it is known. A month or day date SHALL be displayed as month and year ("March 2026"); a year-only date SHALL be displayed as the year ("2025"). The page SHALL NOT invent a month the data does not contain. The date SHALL be marked up as a machine-readable `<time>` element carrying the full stored precision.

#### Scenario: Year-only date

- **WHEN** an event's date is `2025`
- **THEN** its row shows "2025" and no month

#### Scenario: Month date

- **WHEN** an event's date is `2026-12`
- **THEN** its row shows "December 2026"

#### Scenario: Day date

- **WHEN** an event's date is `2026-03-10`
- **THEN** its row shows "March 2026", and its `<time>` element's `datetime` is `2026-03-10`

### Requirement: Resource links

An event MAY have any of these resources: Recording, Event page, Slides, Demo, GitHub. The row SHALL show them together in one resource area, as a labelled link with an icon for each resource that is present, in that order, and SHALL NOT show labels for missing resources. External links SHALL open in a new tab with `rel="noopener noreferrer"`. Each link's accessible name SHALL identify both the resource and the event. Links SHALL give visible hover feedback and a visible keyboard focus indicator.

#### Scenario: Only present resources shown

- **WHEN** an event has a recording link and no other resources
- **THEN** its row shows a single "Recording" link

#### Scenario: Event with no resources

- **WHEN** an event has no resource links
- **THEN** its row shows no resource links and no empty placeholder

### Requirement: Event row layout

From 640px wide, each event row SHALL use three columns: the date on the left, the topic, event details and resources in the centre, and the event image (or a placeholder of the same size) on the right, so that rows align whether or not they have an image. Column widths and image size MAY shrink at tablet widths. Below 640px, a row SHALL stack, in order: date, topic, event details, resources, image.

#### Scenario: Desktop row

- **WHEN** a visitor views `/events` at 1280px width
- **THEN** each row shows the date on the left, the details in the centre and the image area on the right

#### Scenario: Mobile row

- **WHEN** a visitor views `/events` at 360px width
- **THEN** each row's date, topic, details, resources and image are stacked vertically, with no horizontal scrolling

### Requirement: Year grouping

Events SHALL be listed most recent first, in one list, under a heading for each year (for example "2026", then "2025"). A year heading SHALL appear only when that year has at least one event. The page SHALL NOT split events into "Upcoming" and "Past" sections. Events with equal dates SHALL keep their order in the data file. A month or day date SHALL sort above a year-only date in the same year.

#### Scenario: Newest year first

- **WHEN** events are dated `2025` and `2026`
- **THEN** the "2026" heading and its events appear above the "2025" heading and its events

#### Scenario: Month date in its year

- **WHEN** an event is dated `2026-12` and others are dated `2026`
- **THEN** it is listed under the "2026" heading, above the year-only 2026 events

#### Scenario: No upcoming or past headings

- **WHEN** a visitor opens `/events`
- **THEN** there is no "Upcoming Events" or "Past Events" heading; only year headings group the events

### Requirement: Events empty state

When the events data file has no entries, the Events page SHALL still render its title and a friendly empty-state message with a link to the Blog. It SHALL NOT show an error or a blank area.

#### Scenario: No events

- **WHEN** the events data file is empty and a visitor opens `/events`
- **THEN** the page shows its title, an empty-state message and a link to the Blog

### Requirement: Events static export

The Events page SHALL be generated as a static page in the GitHub Pages export and SHALL be included in `sitemap.xml`. The site SHALL NOT generate a `/speaking` page.

#### Scenario: Export contains events and not speaking

- **WHEN** the site is built with the static export configuration
- **THEN** the output contains `/events`, `sitemap.xml` lists `/events`, and there is no `/speaking` page

### Requirement: Events page readability

The events list SHALL be readable without horizontal scrolling at 360px, 768px and 1280px widths, and in both light and dark themes. At narrow widths each row's fields MAY stack vertically.

#### Scenario: Narrow viewport

- **WHEN** a visitor opens `/events` at 360px width
- **THEN** every row's fields are visible without horizontal scrolling
