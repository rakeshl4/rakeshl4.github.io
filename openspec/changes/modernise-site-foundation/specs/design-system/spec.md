## Purpose

Defines the shared visual foundation of the BinaryTrails site: colour roles, typography, spacing, layout widths, theming and responsive behaviour, applied consistently on every page.

## ADDED Requirements

### Requirement: Semantic design tokens

The site SHALL define a single set of design tokens for colour roles (page background, surface, border, primary text, muted text, accent, accent-hover), typography scale, spacing scale, border radii, shadows and transition durations. Each colour role SHALL have a value for light mode and for dark mode. Shared components and page chrome SHALL use these tokens instead of hard-coded raw palette colours.

#### Scenario: Accent colour changed in one place

- **WHEN** the accent token value is changed
- **THEN** links, active navigation, buttons, focus rings and card hover accents across the site all reflect the new colour, with no other edits required

#### Scenario: No stray raw colours in shared chrome

- **WHEN** the header, footer, navigation, cards, buttons and 404 page are rendered
- **THEN** none of them use colours outside the token set (for example a hard-coded `blue-600` alongside the accent)

### Requirement: Minimal neutral palette with one accent

The palette SHALL use neutral backgrounds and greys with exactly one accent hue used for interactive and emphasis elements. The site SHALL NOT use decorative gradients, background patterns or glassmorphism (translucent blurred surfaces) in page chrome.

#### Scenario: Page background is plain

- **WHEN** any page is rendered in either theme
- **THEN** the page background is a flat neutral colour with no pattern, gradient or blur effect

### Requirement: Typography system

The site SHALL use one sans-serif family for UI and body text and one monospace family for code. Headings SHALL follow a consistent scale (page title > h2 > h3 > h4) with distinct size and weight at each level. Body text SHALL use a line height between 1.6 and 1.8. Long-form text containers SHALL be limited to roughly 65–75 characters per line.

#### Scenario: Heading hierarchy is consistent across pages

- **WHEN** the Home, Articles, Projects, Speaking and About pages are compared
- **THEN** each page title uses the same size, weight and spacing

#### Scenario: Code uses monospace family

- **WHEN** inline code or a code block is rendered
- **THEN** it uses the monospace font family from the token set

### Requirement: Consistent layout widths and spacing

The site SHALL provide a standard page container (shared horizontal padding and maximum width) used by the header, main content and footer, so their edges align. Vertical spacing between page sections SHALL come from the spacing scale.

#### Scenario: Header, content and footer align

- **WHEN** any page is viewed at desktop width
- **THEN** the left and right edges of the header content, main content and footer content line up

### Requirement: Light and dark themes

The site SHALL support light and dark themes. On a first visit the theme SHALL follow the operating-system colour-scheme preference. Users SHALL be able to choose Light, Dark or System manually. The choice SHALL persist across pages and visits. The correct theme SHALL be applied before first paint, with no flash of the wrong theme.

#### Scenario: First visit follows system preference

- **WHEN** a visitor with no saved preference whose OS is set to dark mode opens the site
- **THEN** the site renders in the dark theme

#### Scenario: Manual choice persists

- **WHEN** a visitor selects "Light" and then navigates to another page or reloads
- **THEN** the site renders in the light theme regardless of the OS preference

#### Scenario: Return to system

- **WHEN** a visitor selects "System"
- **THEN** the theme follows the OS preference again, including when the OS preference changes while the page is open

### Requirement: Responsive layout

Layouts, typography and navigation SHALL adapt to mobile (< 640px), tablet (640–1023px) and desktop (≥ 1024px) widths without horizontal page scrolling, overlapping elements or clipped text.

#### Scenario: No horizontal overflow on mobile

- **WHEN** any page is viewed at 360px width
- **THEN** the page does not scroll horizontally and all text and controls are fully visible
