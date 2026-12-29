# Design

## Overview

This file records how the theme applies the
[projectious.work brand](https://github.com/projectious-work/brand). The brand
wins where the two differ. `standards.toml` names the brand release.

The theme serves long technical reading. Its look comes from the brand release,
the brand's own documentation site and the real documentation in `src/content/`.

## Tokens

Components use the brand's role tokens from `src/assets/css/brand-tokens.css`:
surface, border, text and accent roles for structure, and the info, success,
warning and danger roles for state. `scripts/check-brand-tokens.mjs` compares them
with the brand export. `src/content/content/en/docs/features/tokens.md` shows them.

## Layout

The header, the sidebar and the content share one alignment rail. The sidebar
becomes a drawer and the table of contents moves into the page on narrow screens.
Cards have a fixed number of columns for each breakpoint, so a single card is not
stretched.

## Components and states

`API.md` lists the components. The kitchen sink page shows each of them in the
light, navy and dark appearances. Links, buttons and controls have hover, focus and
disabled states where they apply; focus uses the brand's ring.

## Content

Interface text is plain and uses sentence case, in English, German and French.
Examples show real theme content. They contain no invented customers or ratings.

## Data visualization

Charts and diagrams take their colours from the brand tokens and follow the
appearance. The series of a chart take `--chart-1` to `--chart-3` in this order. A
chart has a title and a description for screen readers.

## Motion

Motion is limited to short transitions of colour, border and shadow, and to
opening and closing. Reduced motion turns it off. Nothing appears on scroll.

## Do and don't

- Do use a role token. Don't write a colour, radius or size of your own.
- Do use an icon that names the subject of a card. Don't use emoji.
- Don't use gradients, glows or decorative shapes.

These patterns are common in generated designs (`UID-038`). They stay for a reason:

| Pattern | Where | Reason |
|---|---|---|
| Coloured stripe on one side | Callouts, announcement bar | It shows the type of a message next to its icon and title, so it carries meaning. |
| Label, headline and two buttons as the opening | Landing page | It follows the brand's own site: the label is the brand's overline, and the text is aligned to the left. |
| Three cards in a row, each with an icon | Landing page, section overviews | The cards are links to sections, as on the brand's own site. |

## Known gaps

None recorded.
