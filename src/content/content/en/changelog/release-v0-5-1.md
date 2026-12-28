+++
title = "v0.5.1 — builds with the current Hugo"
description = "The documentation site and its archives build with Hugo 0.170 and newer, and the theme no longer asks for Hugo Extended."
date = 2026-12-28T00:00:00+01:00
author = "projectious.work"
tags = ["release", "build"]
aliases = ["/blog/release-v0-5-1/"]
+++

v0.5.1 makes the documentation site build with the current Hugo. The look and the
configuration of the theme do not change.

## Hugo 0.170 and newer

Hugo 0.170 removed the built-in LibSass and the extended edition. The documentation
site and its version archives now compile their SCSS with
[Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass). The theme itself
has no SCSS, so the standard edition of Hugo is enough.

## Corrections

- The build scripts show the error of a failed Hugo build.
- The deployment script pushes a deployment that an earlier run could not push.
- The licence files of Source Sans 3 and IBM Plex Mono name Adobe and IBM.

## Upgrading

No change is needed for most sites. A site that compiles its own SCSS with
`css.Sass` needs Dart Sass on the `PATH` with Hugo 0.170 or newer. See the
[developer guide](/docs/developer-guide/).

Download the archive, checksum and bill of materials from the
[v0.5.1 GitHub Release](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.5.1).
