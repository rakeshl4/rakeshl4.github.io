## REMOVED Requirements

### Requirement: Speaking page

**Reason**: Replaced by the Events page (`events-page` capability), which covers talks, workshops and other community events with upcoming/past grouping.
**Migration**: Talks are listed at `/events`, from `data/eventsData.ts`. The `/speaking` URL is no longer generated. It was never linked from the navigation.

## MODIFIED Requirements

### Requirement: Empty states

When the Projects data file has no entries, the page SHALL still render its title, a one-line introduction and a friendly empty-state message (for example "Projects are coming soon"), with a link to the Blog page. The page SHALL NOT show an error or a blank area.

#### Scenario: No projects yet

- **WHEN** the projects data file is empty and a visitor opens `/projects`
- **THEN** the page shows its title, an empty-state message and a link to the Blog page

### Requirement: Static export compatibility

The Projects page SHALL be generated at build time as a static page in the GitHub Pages export and SHALL be included in the sitemap.

#### Scenario: Page present in export

- **WHEN** the site is built with the static export configuration
- **THEN** the output contains a page for `/projects`, and it appears in `sitemap.xml`
