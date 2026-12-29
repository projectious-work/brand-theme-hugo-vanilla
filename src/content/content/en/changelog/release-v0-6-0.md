+++
title = "v0.6.0 — brand v4.3.0 and the original fonts"
description = "Text, links, controls and charts are easier to read, all fonts are the unchanged files of their publishers, and five security problems are fixed."
date = 2026-12-29T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-6-0/"]
+++

v0.6.0 implements the projectious.work brand v4.3.0 and ships its fonts in their
original form.

## Brand

In navy and deep, secondary, muted, link and status text is lighter. Links and
accent text have their own tokens, `--color-text-link` and `--color-text-accent`.
The Tailwind utility `text-accent` uses the second one. The borders of controls
reach a contrast of 3:1, and charts have one colour for each series. See [Tailwind
and design tokens](/docs/features/tailwind/).

## Fonts

All fonts are the unchanged files of their publishers. Earlier versions had files
reduced to Latin characters, which may not carry the reserved names of Source Sans 3
and IBM Plex Mono. The original files are larger; browsers load only those a page
uses.

## Security

The first penetration test of the theme found five problems, and all are fixed. The
most important one: a prepared search link crashed the browser tab. The shortcodes
`wavedrom` and `jsxgraph` no longer accept `url`, because both libraries can run
code from their source.

## Corrections

- A page set to light on a system in dark mode has light menus and dialogs.
- The label of a primary button that is a link stays white on hover in dark.
- The theme names Hugo 0.158.0 as its minimum. Older versions cannot build it.
- The checksum file of a release works with `sha256sum -c`.

## Upgrading

Most sites need no change. If a page uses `wavedrom` or `jsxgraph` with `url`,
download the file, check it, and use `src`. Update Hugo first if your build pins a
version below 0.158.0. If your own CSS names a file of Source Sans 3 or Plus Jakarta
Sans with a fixed weight, use `source-sans-3-latin-variable.woff2` or
`plus-jakarta-sans-latin-variable.woff2`.

Download the archive, checksum and bill of materials from the
[v0.6.0 GitHub Release](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.0).
