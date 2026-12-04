## Purpose

Defines how articles are presented in listings (the home page, the `/posts` list and tag pages): the typography and visual hierarchy of each article entry, summary truncation, interaction states, and tag styling.

## ADDED Requirements

### Requirement: Article title typography

Article titles in every listing SHALL be set in Geist at semibold weight (600), falling back to the site's sans-serif stack if Geist fails to load. Titles SHALL use the same size, line height and letter spacing on the home page, `/posts` and tag pages, and SHALL remain the largest and highest-contrast text in each entry.

#### Scenario: Titles render in Geist Semibold

- **WHEN** a reader views the home page, `/posts` or any tag page
- **THEN** each article title is rendered in Geist at weight 600

#### Scenario: Titles are consistent across listings

- **WHEN** the same article's entry is compared on the home page and on `/posts`
- **THEN** its title has identical font family, size, weight, line height and letter spacing

#### Scenario: Font fallback

- **WHEN** Geist is unavailable
- **THEN** titles render in the site's sans-serif fallback at semibold weight with no layout break

### Requirement: Article entry hierarchy

Each article entry SHALL present, in this order: the publication date, the title, the summary (when present) and the tags (when present). The date SHALL be visually subordinate to the title (smaller and muted), the summary SHALL be muted body-size text, and tags SHALL be the smallest element. Text colour pairs SHALL meet WCAG 2.1 contrast of at least 4.5:1 in both light and dark themes.

#### Scenario: Order and emphasis

- **WHEN** a reader scans an article entry
- **THEN** the date appears above the title in smaller muted text, the summary follows in muted text, and tags appear last

#### Scenario: Entry without summary or tags

- **WHEN** an article has no summary or no tags
- **THEN** the missing element is omitted without leaving an empty gap

#### Scenario: Contrast in both themes

- **WHEN** the listing is viewed in light and in dark theme
- **THEN** the date, title, summary and tag text each meet at least 4.5:1 contrast against their background

### Requirement: Consistent summary clamping

Article summaries in listings SHALL be visually limited to the same maximum number of lines (three) on every listing page and at every viewport width, with an ellipsis indicating truncation. Truncation SHALL be visual only: the full summary text SHALL remain in the document for assistive technology.

#### Scenario: Long summary is clamped

- **WHEN** an article's summary would wrap to more than three lines
- **THEN** it is cut off after the third line with an ellipsis

#### Scenario: Same clamp on all listings

- **WHEN** the same article is shown on the home page, `/posts` and a tag page
- **THEN** its summary is clamped to the same number of lines in each

#### Scenario: Screen readers get the full summary

- **WHEN** a screen reader reads a clamped summary
- **THEN** the full summary text is announced

### Requirement: Article card interaction states

Each article entry SHALL be a single card with a subtle border, and the whole card SHALL be the click target for the article (tag links excepted). On pointer hover and on keyboard focus within the card, the card SHALL show a subtle change to its border and shadow, and the title SHALL take the accent colour. The card SHALL NOT scale, rotate or move. Keyboard focus SHALL be clearly visible on the card. State transitions SHALL be disabled when the user prefers reduced motion.

#### Scenario: Hovering a card

- **WHEN** a pointer hovers an article card
- **THEN** the card's border and shadow change subtly, the title turns the accent colour, and the card does not move or scale

#### Scenario: Keyboard focus

- **WHEN** a keyboard user tabs to an article's link
- **THEN** a visible focus indicator appears and the card shows the same highlight as on hover

#### Scenario: Reduced motion

- **WHEN** the operating system requests reduced motion
- **THEN** the hover and focus changes apply without animated transitions

### Requirement: Tag chip styling

Tags SHALL render as compact chips with a subtle filled background, consistent horizontal and vertical padding, and a uniform height regardless of label. Linked tags SHALL be at least 24px tall (WCAG 2.2 target size), SHALL show an accent-tinted hover and focus state, and SHALL remain independently focusable and clickable inside an article card.

#### Scenario: Uniform chips

- **WHEN** an article card shows several tags of different lengths
- **THEN** every chip has the same height, padding, background and text size

#### Scenario: Tag hover and focus

- **WHEN** a pointer hovers a tag, or a keyboard user focuses it
- **THEN** the chip's background and text shift towards the accent colour and a focus indicator is visible on keyboard focus

#### Scenario: Tag link inside a card

- **WHEN** a reader clicks a tag inside an article card
- **THEN** they go to that tag's page, not the article

### Requirement: Listing layout preserved

The refinement SHALL NOT change the listing's content width, column structure, the number of articles shown, the order of articles, the header or navigation, or the page structure. Listings SHALL remain usable from 320px wide upward without horizontal scrolling.

#### Scenario: Width unchanged

- **WHEN** the home page and `/posts` are compared before and after the change at the same viewport width
- **THEN** the list column has the same width and position

#### Scenario: Narrow viewport

- **WHEN** a listing is viewed at 320px wide
- **THEN** cards, titles, summaries and tag chips fit without horizontal scrolling or overlapping text
