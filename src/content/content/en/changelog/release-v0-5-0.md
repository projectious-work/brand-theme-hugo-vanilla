+++
title = "v0.5.0 — brand v4.0.0 and a kitchen sink"
description = "The theme implements the projectious.work brand v4.0.0, shows every component on one page and supports a strict Content Security Policy."
date = 2026-12-25T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-5-0/"]
+++

v0.5.0 implements the projectious.work brand v4.0.0. A
[kitchen sink](/docs/examples/kitchen-sink/) shows every component on one page and
all three appearances side by side.

## Brand

Tags, focus ring, dark surfaces and terminal colours follow the brand export, and a
check in the release gate compares them. Token names that end in `-light`, `-navy`
or `-deep` show one appearance regardless of the colour mode. See
[Tailwind and design tokens](/docs/features/tailwind/).

## Security

The theme has no inline scripts any more, so a site can use a Content Security
Policy. See [Site-wide configuration](/docs/configuration/site-wide/). The release
has a software bill of materials, and the optional notebook conversion uses
versions without known vulnerabilities.

## Corrections

- Images and recordings work on pages in every language.
- The command palette opens on pages with a terminal recording.
- Terminal recordings use the brand palette.
- Molecules, algorithms and interactive mathematics are readable in dark mode.
- Timing diagrams fit narrow screens.

## Upgrading

Existing token names still work. Navy is now also the dark appearance for readers
without JavaScript; set `darkSurface = "deep"` to keep the darker one. Reinstall
the notebook environment from `scripts/requirements.txt` if you use it.

Download the archive, checksum and bill of materials from the
[v0.5.0 GitHub Release](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.5.0).
