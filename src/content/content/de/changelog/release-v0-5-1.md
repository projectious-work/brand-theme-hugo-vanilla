+++
title = "v0.5.1 — baut mit dem aktuellen Hugo"
description = "Die Dokumentation und ihre Archive bauen mit Hugo ab 0.170, und das Theme verlangt kein Hugo Extended mehr."
date = 2026-12-28T00:00:00+01:00
author = "projectious.work"
tags = ["release", "build"]
aliases = ["/blog/release-v0-5-1/"]
+++

Mit v0.5.1 baut die Dokumentation mit dem aktuellen Hugo. Aussehen und
Konfiguration des Themes bleiben gleich.

## Hugo ab 0.170

Hugo 0.170 enthält LibSass nicht mehr, und die Extended-Ausgabe ist entfallen. Die
Dokumentation und ihre Versionsarchive übersetzen ihr SCSS jetzt mit
[Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass). Das Theme selbst
enthält kein SCSS, deshalb genügt die Standardausgabe von Hugo.

## Korrekturen

- Die Build-Skripte zeigen den Fehler eines gescheiterten Hugo-Builds an.
- Das Deployment-Skript holt einen zuvor gescheiterten Push nach.
- Die Lizenzdateien von Source Sans 3 und IBM Plex Mono nennen Adobe und IBM.

## Aktualisieren

Die meisten Websites müssen nichts ändern. Wer eigenes SCSS mit `css.Sass`
übersetzt, braucht mit Hugo ab 0.170 Dart Sass im `PATH`. Siehe den
[Entwicklerleitfaden](/docs/developer-guide/).

Archiv, Prüfsumme und Stückliste stehen im
[GitHub-Release v0.5.1](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.5.1).
