## Purpose

Defines the data-driven Speaking and Projects pages of the BinaryTrails site, so the author can list talks and projects by editing data files rather than page code.

## ADDED Requirements

### Requirement: Speaking page

The site SHALL serve a Speaking page at `/speaking` that lists talks from a site data file. Each entry SHALL include a title, event name and date, and MAY include a location, a short description and links (slides, recording, event page). Entries SHALL be shown newest first using the speaking card style.

#### Scenario: Talks listed newest first

- **WHEN** the data file contains talks dated 2024-05-01 and 2025-09-10
- **THEN** the 2025-09-10 talk appears above the 2024-05-01 talk

### Requirement: Projects page

The site SHALL serve a Projects page at `/projects` that lists projects from a site data file using the project card style. The template placeholder projects ("A Search Engine", "The Time Machine") SHALL be removed.

#### Scenario: Placeholders removed

- **WHEN** a visitor opens `/projects`
- **THEN** no template placeholder projects are shown

### Requirement: Empty states

When the Speaking or Projects data file has no entries, the page SHALL still render its title, a one-line introduction and a friendly empty-state message (for example "Talks are coming soon"), with a link to the Articles page. The page SHALL NOT show an error or a blank area.

#### Scenario: No talks yet

- **WHEN** the speaking data file is empty and a visitor opens `/speaking`
- **THEN** the page shows its title, an empty-state message and a link to Articles

### Requirement: Static export compatibility

The Speaking and Projects pages SHALL be generated at build time as static pages in the GitHub Pages export and SHALL be included in the sitemap.

#### Scenario: Pages present in export

- **WHEN** the site is built with the static export configuration
- **THEN** the output contains pages for `/speaking` and `/projects`, and both appear in `sitemap.xml`
