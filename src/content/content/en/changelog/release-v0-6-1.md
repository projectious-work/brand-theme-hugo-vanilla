+++
title = "v0.6.1 — safer diagrams and a blue heat map"
description = "A diagram from another host can no longer redirect a page or run code, heat maps use one colour scale, and links with an ampersand work."
date = 2026-12-29T12:00:00+01:00
author = "projectious.work"
tags = ["release", "security"]
aliases = ["/blog/release-v0-6-1/"]
+++

v0.6.1 closes gaps that two penetration tests found, and fixes two visible bugs.

## Security

- The build stops when a D2, Graphviz or Typst drawing contains a form, a page setting
  such as `<meta>`, or a `data-` attribute. Before, a D2 source from another host could
  send readers to a foreign page or run code.
- Files from jsDelivr have integrity hashes, so the browser refuses a changed file.
- The style sheet of pseudocode.js is part of the theme and no longer loads a file from
  a second host.
- A data set can no longer make the browser contact an address through a colour column.

## Corrections

- Heat maps and other plots with a numeric colour column use one blue scale of the
  brand. The strongest colour has the highest value.
- Links and images in Markdown keep an `&` in their address.
- The documentation says where a page with `private = true` still appears. See
  [Search](/docs/features/search/).

## Upgrading

Most sites need no change. If the build stops at a diagram, remove the element that the
message names from its source.

Download the archive, checksum and bill of materials from the
[v0.6.1 GitHub Release](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.1).
