## Purpose

Defines how visitors move around the BinaryTrails site: the primary navigation structure, the sticky header, the mobile menu and the footer navigation, with stable URLs.

## ADDED Requirements

### Requirement: Primary navigation structure

The primary navigation SHALL contain, in order: Home, Articles, Topics, Speaking, Projects, About. Articles SHALL link to `/posts`, Topics to `/tags`, Speaking to `/speaking`, Projects to `/projects` and About to `/about`. The same structure SHALL be used in the desktop header and the mobile menu.

#### Scenario: Desktop navigation items

- **WHEN** a visitor views any page at desktop width
- **THEN** the header shows the navigation items Home, Articles, Topics, Speaking, Projects and About, in that order

### Requirement: Stable URLs

Existing article and tag URLs SHALL remain unchanged: articles at `/posts/<slug>`, the article list at `/posts`, tags at `/tags` and `/tags/<tag>`. Renaming a navigation label SHALL NOT change the URL it points to.

#### Scenario: Existing article link still works

- **WHEN** a visitor opens a previously published `/posts/<slug>` URL
- **THEN** the article is served at that URL with no redirect

### Requirement: Active navigation state

The navigation item for the current section SHALL be visually highlighted and marked with `aria-current="page"`. A section SHALL count as current for its own URL and for any nested URL (for example, Articles is active on `/posts`, `/posts/page/2` and `/posts/<slug>`, and Topics is active on `/tags` and `/tags/<tag>`). Home SHALL be active only on `/`.

#### Scenario: Article page highlights Articles

- **WHEN** a visitor is reading `/posts/some-article`
- **THEN** the Articles item is highlighted and has `aria-current="page"`, and no other item is highlighted

#### Scenario: Home not active on nested pages

- **WHEN** a visitor is on `/about`
- **THEN** the Home item is not highlighted

### Requirement: Sticky header

The site header SHALL stay visible at the top of the viewport while scrolling. It SHALL contain the BinaryTrails logo and wordmark, the primary navigation (at desktop width), search, the theme toggle and (below desktop width) the mobile menu button. It SHALL have a solid background so content scrolling beneath it does not show through.

#### Scenario: Header remains visible on scroll

- **WHEN** a visitor scrolls down a long article
- **THEN** the header stays fixed at the top of the viewport and covers the content behind it

### Requirement: Logo links home

The BinaryTrails logo and wordmark SHALL be a single link to the homepage, with an accessible name of "BinaryTrails home".

#### Scenario: Clicking the logo

- **WHEN** a visitor clicks the logo from any page
- **THEN** they are taken to `/`

### Requirement: Accessible mobile menu

Below the desktop breakpoint (1024px) the primary navigation SHALL collapse behind a menu button, because six items plus search and the theme toggle do not fit on one row at tablet widths. The button SHALL expose its expanded or collapsed state to assistive technology. The open menu SHALL trap keyboard focus, prevent background scrolling, close on Escape, close when a link is chosen, close through a visible close control, and return focus to the menu button on close. The current section SHALL be highlighted in the menu.

#### Scenario: Open and close with keyboard

- **WHEN** a keyboard user activates the menu button and then presses Escape
- **THEN** the menu opens with focus inside it, then closes and focus returns to the menu button

#### Scenario: Navigating closes the menu

- **WHEN** a visitor opens the mobile menu and selects "Articles"
- **THEN** the menu closes and the Articles page is shown

### Requirement: Footer navigation

Every page SHALL end with a footer containing: a copyright line with the author name and current year, links to the main sections (Articles, Topics, Speaking, Projects, About), and links to GitHub, LinkedIn and the RSS feed. External links SHALL open in a new tab with `rel="noopener noreferrer"`.

#### Scenario: Footer contents

- **WHEN** any page is rendered
- **THEN** the footer shows the copyright line, the five section links, and GitHub, LinkedIn and RSS links

#### Scenario: RSS link resolves

- **WHEN** a visitor follows the footer RSS link
- **THEN** they reach the site's `feed.xml`
