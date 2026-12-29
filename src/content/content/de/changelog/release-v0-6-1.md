+++
title = "v0.6.1 — sicherere Diagramme und eine blaue Heatmap"
description = "Ein Diagramm von einem fremden Server kann eine Seite nicht mehr umleiten oder Code ausführen, Heatmaps nutzen eine Farbskala, und Links mit Und-Zeichen funktionieren."
date = 2026-12-29T12:00:00+01:00
author = "projectious.work"
tags = ["release", "security"]
aliases = ["/blog/release-v0-6-1/"]
+++

v0.6.1 schließt Lücken aus zwei Penetrationstests und behebt zwei sichtbare Fehler.

## Sicherheit

- Der Build bricht ab, wenn eine Zeichnung von D2, Graphviz oder Typst ein Formular,
  eine Seiteneinstellung wie `<meta>` oder ein `data-`-Attribut enthält. Bisher konnte
  eine D2-Quelle von einem fremden Server Leser umleiten oder Code ausführen.
- Dateien von jsDelivr haben Prüfsummen, sodass der Browser eine veränderte Datei
  ablehnt.
- Das Stylesheet von pseudocode.js gehört zum Theme und lädt keine Datei mehr von einem
  zweiten Server.
- Ein Datensatz kann den Browser nicht mehr über eine Farbspalte zu einer fremden
  Adresse schicken.

## Korrekturen

- Heatmaps und andere Diagramme mit einer Farbspalte aus Zahlen nutzen eine blaue Skala
  der Marke. Die kräftigste Farbe hat der höchste Wert.
- Links und Bilder in Markdown behalten ein `&` in ihrer Adresse.
- Die Dokumentation nennt, wo eine Seite mit `private = true` weiterhin erscheint.
  Siehe [Suche](/docs/features/search/).

## Aktualisieren

Die meisten Websites müssen nichts ändern. Bricht der Build bei einem Diagramm ab,
entfernen Sie das in der Meldung genannte Element aus der Quelle.

Archiv, Prüfsumme und Stückliste stehen im
[GitHub-Release v0.6.1](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.1).
