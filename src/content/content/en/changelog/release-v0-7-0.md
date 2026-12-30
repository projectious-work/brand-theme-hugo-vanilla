+++
title = "v0.7.0 — private pages leave llms.txt, plots read JSON"
description = "A page with private = true is no longer listed in llms.txt, RSS feeds and the print view, and plots draw numbers from JSON, YAML and TOML."
date = 2026-12-30T12:00:00+01:00
author = "projectious.work"
tags = ["release"]
aliases = ["/blog/release-v0-7-0/"]
+++

v0.7.0 makes `private = true` work in every generated list and repairs plots from JSON.

## Private pages

- A page with `private = true` is no longer in `llms.txt`, RSS feeds and the print view
  of its section. Before, only search, sitemap, sidebar and command palette left it out.
- In `llms.txt`, the public pages of a private section are listed under "Optional".
- The page is still published, and related pages still link to it. See
  [Search](/docs/features/search/).

## Corrections

- A `plot` draws numbers, booleans and empty values from JSON, YAML and TOML. Before, it
  stayed empty, and so did all later plots of the page.
- A long text in a colour column of a plot no longer blocks the browser tab.

## Upgrading

Most sites need no change. If a private page should stay in your feed or in `llms.txt`,
remove `private = true` from it.

Download the archive, checksum and bill of materials from the
[v0.7.0 GitHub Release](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.7.0).
