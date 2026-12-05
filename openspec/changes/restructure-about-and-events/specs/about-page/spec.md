## Purpose

Defines the BinaryTrails About page as a short, profile-led introduction to the author and the blog, with talks and events kept on the separate Events page.

## ADDED Requirements

### Requirement: About page sections

The About page at `/about` SHALL consist of three sections, in this order: Profile Hero, What I Do, About BinaryTrails. It SHALL NOT contain a "Recent Talks" section or any list of individual talks.

#### Scenario: Section order

- **WHEN** a visitor opens `/about`
- **THEN** they see the profile hero first, then "What I Do", then "About BinaryTrails"

#### Scenario: No talks on About

- **WHEN** a visitor opens `/about`
- **THEN** there is no "Recent Talks" heading and no list of talks

### Requirement: Profile hero

The hero SHALL show:

- the author's profile photograph, displayed between 160px and 180px wide and tall, as a circle, with alt text naming the author;
- the author's name, as the page's main heading;
- the professional title;
- an introduction of one or two short paragraphs, in a natural first-person voice;
- links to GitHub, LinkedIn and Email.

Each social link SHALL have an accessible name ("GitHub", "LinkedIn", "Email"). The email link SHALL use `mailto:`. GitHub and LinkedIn SHALL open in a new tab.

#### Scenario: Hero contents

- **WHEN** a visitor opens `/about`
- **THEN** the hero shows the photo at 160–180px, the name, the title, the introduction, and GitHub, LinkedIn and Email links

#### Scenario: Email link

- **WHEN** a visitor activates the Email link
- **THEN** their mail client opens a message to the author's email address

### Requirement: What I Do grid

The "What I Do" section SHALL present exactly four focus areas, each with a title and a one- or two-sentence description:

- AI & Agent Engineering
- Software & Cloud Architecture
- Technical Leadership
- Speaking & Knowledge Sharing

It SHALL use a two-column grid at widths of 640px and above, and a single column below 640px. The "Speaking & Knowledge Sharing" item SHALL link to the Events page.

#### Scenario: Two columns on desktop

- **WHEN** a visitor views `/about` at 1280px width
- **THEN** the four focus areas are laid out in two columns and two rows

#### Scenario: Single column on mobile

- **WHEN** a visitor views `/about` at 360px width
- **THEN** the four focus areas are stacked in a single column

#### Scenario: Link to Events

- **WHEN** a visitor activates the link in the Speaking & Knowledge Sharing item
- **THEN** they are taken to `/events`

### Requirement: About BinaryTrails section

The "About BinaryTrails" section SHALL briefly explain why the author started the blog, what technologies and topics it explores, and what readers can expect. It SHALL be no more than three short paragraphs. It SHALL include a link to the articles at `/posts`.

#### Scenario: Link to articles

- **WHEN** a visitor activates the articles link in the About BinaryTrails section
- **THEN** they are taken to `/posts`

### Requirement: About page readability

The About page SHALL be readable without horizontal scrolling at 360px, 768px and 1280px widths, and in both light and dark themes, using the site's existing colour tokens.

#### Scenario: Dark theme

- **WHEN** a visitor views `/about` with the dark theme
- **THEN** all text, cards and icons have legible contrast against the dark background
