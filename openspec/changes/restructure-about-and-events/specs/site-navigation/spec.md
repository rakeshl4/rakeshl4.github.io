## MODIFIED Requirements

### Requirement: Primary navigation structure

The primary navigation SHALL contain, in order: Home, Blog, Events, About. Home SHALL link to `/`, Blog to `/posts`, Events to `/events` and About to `/about`. About SHALL be the last navigation link. Search and the theme toggle SHALL follow the navigation links in the header. The same structure SHALL be used in the desktop header and the mobile menu.

#### Scenario: Desktop navigation items

- **WHEN** a visitor views any page at desktop width
- **THEN** the header shows the navigation items Home, Blog, Events and About, in that order, followed by the search button and the theme toggle

#### Scenario: Mobile menu items

- **WHEN** a visitor opens the mobile menu
- **THEN** it lists Home, Blog, Events and About, in that order

#### Scenario: Removed sections are not linked

- **WHEN** a visitor views the header or the mobile menu
- **THEN** there is no Speaking, Topics or Projects item

### Requirement: Active navigation state

The navigation item for the current section SHALL be visually highlighted and marked with `aria-current="page"`. A section SHALL count as current for its own URL and for any nested URL (for example, Blog is active on `/posts`, `/posts/page/2` and `/posts/<slug>`, and Events is active on `/events`). Home SHALL be active only on `/`.

#### Scenario: Article page highlights Blog

- **WHEN** a visitor is reading `/posts/some-article`
- **THEN** the Blog item is highlighted and has `aria-current="page"`, and no other item is highlighted

#### Scenario: Events page highlights Events

- **WHEN** a visitor is on `/events`
- **THEN** the Events item is highlighted and has `aria-current="page"`

#### Scenario: Home not active on nested pages

- **WHEN** a visitor is on `/about`
- **THEN** the Home item is not highlighted

### Requirement: Accessible mobile menu

Below the desktop breakpoint (1024px) the primary navigation SHALL collapse behind a menu button. The button SHALL expose its expanded or collapsed state to assistive technology. The open menu SHALL trap keyboard focus, prevent background scrolling, close on Escape, close when a link is chosen, close through a visible close control, and return focus to the menu button on close. The current section SHALL be highlighted in the menu.

#### Scenario: Open and close with keyboard

- **WHEN** a keyboard user activates the menu button and then presses Escape
- **THEN** the menu opens with focus inside it, then closes and focus returns to the menu button

#### Scenario: Navigating closes the menu

- **WHEN** a visitor opens the mobile menu and selects "Events"
- **THEN** the menu closes and the Events page is shown

### Requirement: Footer navigation

Every page SHALL end with a footer containing: a copyright line with the author name and current year, links to the main sections (Blog, Events, About, in that order), and links to GitHub, LinkedIn and the RSS feed. External links SHALL open in a new tab with `rel="noopener noreferrer"`.

#### Scenario: Footer contents

- **WHEN** any page is rendered
- **THEN** the footer shows the copyright line, the Blog, Events and About section links, and GitHub, LinkedIn and RSS links

#### Scenario: RSS link resolves

- **WHEN** a visitor follows the footer RSS link
- **THEN** they reach the site's `feed.xml`
