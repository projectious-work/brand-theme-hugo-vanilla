+++
title = "v0.4.1 — main menu on phones and the brand focus ring"
description = "Every main menu entry is reachable on small screens, the header fits down to 320px, and the strong focus ring follows the brand."
date = 2026-12-24T18:00:00+01:00
author = "projectious.work"
tags = ["release", "navigation", "accessibility"]
aliases = ["/blog/release-v0-4-1/"]
+++

v0.4.1 corrects navigation on phones and tablets and brings two accessibility
details back in line with the brand. No configuration changes are needed.

## Navigation on small screens

Below 1024px every page now shows the menu button. The drawer lists the main menu
first and, on documentation pages, the section navigation below it. It opens under
the header even while an announcement is visible, and `Esc` closes it.

All header controls stay on screen down to 320px. Labels become icons, and the
repository link moves into the drawer.

## Accessibility

The strong focus ring is a two-pixel midnight outline with a two-pixel gap, in
light and dark modes. It no longer uses the accent colour, which marks the active
state. Accent tags in light mode now measure 8.54:1 instead of 4.10:1.

## Upgrading

Sites that worked around the missing menu with `hooks/styles-end.html` can remove
that CSS. Sites that replace `partials/sidebar.html` or `_default/baseof.html`
should read [Header and navigation](/docs/features/header-navigation/).

Download the archive and checksum from the
[v0.4.1 GitHub Release](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.4.1).
