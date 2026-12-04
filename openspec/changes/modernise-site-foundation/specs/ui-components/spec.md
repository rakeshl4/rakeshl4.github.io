## Purpose

Defines the shared, reusable UI building blocks of the BinaryTrails site (cards, buttons, links and icons) and the interaction and accessibility standards they must meet.

## ADDED Requirements

### Requirement: Standard card styles

The site SHALL provide card styles for articles, projects and speaking entries that share one surface treatment (background, border, radius and padding from the design tokens). An article card SHALL show the title, date, tags and summary. A project card SHALL show the title, description and an optional image and link. A speaking card SHALL show the talk title, event, date and optional links to slides or a recording. Each card that links somewhere SHALL have exactly one primary link target, so keyboard and screen-reader users don't meet duplicate links.

#### Scenario: Home and article list use the same article card

- **WHEN** the home page and the `/posts` list are compared
- **THEN** articles are presented with the same card style and the same information

#### Scenario: Single link per card

- **WHEN** a keyboard user tabs through a list of article cards
- **THEN** focus moves to one link per card (plus any tag links), not several links to the same article

### Requirement: Subtle card hover state

Interactive cards SHALL show a subtle hover and focus state (for example a border or accent change, or a slight shadow). Cards SHALL NOT scale, rotate or move more than 2px on hover.

#### Scenario: Hovering a card

- **WHEN** a pointer hovers an article card
- **THEN** the card's border or shadow changes subtly and the card does not scale up

### Requirement: Buttons and text links

The site SHALL provide a primary button (accent background), a secondary button (neutral or outlined), and a text-link style (accent colour with a clear hover state). Each SHALL have hover, focus-visible and disabled states. Calls to action across the site (for example "All articles" and the 404 "Back to homepage") SHALL use these styles.

#### Scenario: 404 call to action uses primary button

- **WHEN** a visitor lands on a non-existent URL
- **THEN** the "Back to homepage" control uses the primary button style

### Requirement: Consistent icon set

UI icons (menu, close, theme options, search, external link, RSS, arrows) SHALL come from a single icon set with consistent stroke weight and size. Brand logos (GitHub, LinkedIn) MAY use their official marks. Icons that are decorative SHALL be hidden from assistive technology, and icon-only controls SHALL have an accessible name.

#### Scenario: Icon-only buttons are labelled

- **WHEN** a screen reader focuses the theme toggle, search or mobile menu button
- **THEN** it announces a descriptive name (for example "Toggle theme", "Search", "Open menu")

### Requirement: Restrained motion

Hover and focus transitions SHALL last 200ms or less and SHALL only change colour, opacity, border, shadow or small translations. When the user has `prefers-reduced-motion: reduce` set, non-essential transitions and animations SHALL be disabled.

#### Scenario: Reduced motion respected

- **WHEN** a visitor with reduced-motion enabled opens the mobile menu or hovers a card
- **THEN** changes happen without animated movement

### Requirement: Accessibility baseline

All text and interactive elements SHALL meet WCAG 2.1 AA contrast (4.5:1 for normal text, 3:1 for large text and UI components) in both light and dark themes. Every interactive element SHALL show a visible focus indicator when focused by keyboard. Each page SHALL offer a "Skip to content" link as the first focusable element, which moves focus to the main content.

#### Scenario: Visible focus everywhere

- **WHEN** a keyboard user tabs through the header, a page and the footer
- **THEN** every focused element shows a clearly visible focus ring in both themes

#### Scenario: Skip link

- **WHEN** a keyboard user presses Tab once on any page and activates the focused link
- **THEN** focus moves to the start of the main content, past the header
