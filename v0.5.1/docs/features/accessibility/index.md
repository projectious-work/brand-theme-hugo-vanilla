# Accessibility

> Keyboard behavior, reader preferences and author responsibilities.


The theme provides semantic landmarks, a skip link, visible keyboard focus,
44-pixel primary targets, accessible menus and dialogs, reduced-motion support,
scalable type and non-text contrast for interactive controls.

## Reader controls

The accessibility menu stores preferences locally:

- text sizes from 112% to 200%;
- high contrast;
- a **Strong focus ring** that also covers the search fields;
- underlined prose links;
- reduced motion; and
- expanded text spacing.

These controls supplement operating-system preferences. They do not replace the
browser's own zoom or accessibility tools.

**High contrast** strengthens foreground roles and interactive boundaries. It
does not underline links. **Underlined links** is an independent preference so
readers can enable either treatment or combine both.

To see **Strong focus ring**, enable it, then press `Tab` rather than clicking.
Keyboard focus around the search field, menu buttons, links and form controls
is a solid two-pixel outline with a two-pixel gap: `midnight-9` in light mode and
`midnight-12` in both dark modes, as the brand specifies. The accent colour is not
used, because it already marks the active state. Browsers normally hide
`:focus-visible` for pointer clicks, so clicking a control is not a reliable
demonstration. The preference persists in local storage for this site origin.

The ring has the same colour without the preference. Its contrast against the
page is 12.10:1 in light mode, 10.83:1 on navy and 12.62:1 on deep. A pinned
name, for example `--focus-ring-strong-navy`, gives the colour of one appearance.

## Author responsibilities

Supply meaningful image alternatives, use headings in order, label icon-only
shortcodes, avoid autoplay, and do not communicate status through colour alone.
Run the keyboard and axe checks documented in `TESTING.md` after changing layouts.

Set `params.accessibilityMenu = false` only if the host product supplies equivalent
controls elsewhere.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.5.1/docs/features/accessibility/index.md
