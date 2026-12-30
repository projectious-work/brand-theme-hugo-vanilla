+++
title = "v0.7.0 — private Seiten verlassen llms.txt, Diagramme lesen JSON"
description = "Eine Seite mit private = true steht nicht mehr in llms.txt, RSS-Feeds und Druckansicht, und Diagramme zeichnen Zahlen aus JSON, YAML und TOML."
date = 2026-12-30T12:00:00+01:00
author = "projectious.work"
tags = ["release"]
aliases = ["/blog/release-v0-7-0/"]
+++

Mit v0.7.0 wirkt `private = true` in allen erzeugten Listen, und Diagramme aus JSON
funktionieren.

## Private Seiten

- Eine Seite mit `private = true` steht nicht mehr in `llms.txt`, den RSS-Feeds und der
  Druckansicht ihres Bereichs. Bisher fehlte sie nur in Suche, Sitemap, Seitenleiste und
  Befehlspalette.
- In `llms.txt` stehen die öffentlichen Seiten eines privaten Bereichs unter „Optional“.
- Die Seite wird weiterhin veröffentlicht, und verwandte Seiten verlinken sie. Siehe
  [Suche](/docs/features/search/).

## Korrekturen

- `plot` zeichnet Zahlen, Wahrheitswerte und leere Werte aus JSON, YAML und TOML. Bisher
  blieben das Diagramm und alle folgenden Diagramme der Seite leer.
- Ein langer Text in der Farbspalte eines Diagramms blockiert den Browser-Tab nicht mehr.

## Aktualisieren

Die meisten Websites müssen nichts ändern. Soll eine private Seite im Feed oder in
`llms.txt` bleiben, entfernen Sie dort `private = true`.

Archiv, Prüfsumme und Stückliste stehen im
[GitHub-Release v0.7.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.7.0).
