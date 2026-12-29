+++
title = "v0.6.0 — Brand v4.2.0 und die Original-Schriften"
description = "Text, Links und Statusfarben sind in den dunklen Darstellungen besser lesbar, und Source Sans 3 und IBM Plex Mono sind die unveränderten Dateien von Adobe und IBM."
date = 2026-12-29T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-6-0/"]
+++

v0.6.0 setzt die Marke projectious.work in Version 4.2.0 um und liefert zwei ihrer
Schriften im Original.

## Marke

In Navy und Deep sind sekundärer und gedämpfter Text, Links und Statustexte heller.
Links und Akzenttext haben eigene Tokens, `--color-text-link` und
`--color-text-accent`. Die Tailwind-Klasse `text-accent` nutzt das zweite. Siehe
[Tailwind und Design-Tokens](/docs/features/tailwind/).

## Schriften

Source Sans 3 und IBM Plex Mono sind die unveränderten Dateien von Adobe und IBM.
Frühere Versionen enthielten auf lateinische Zeichen verkleinerte Dateien, die die
reservierten Schriftnamen nicht tragen dürfen. Die Originale sind größer; Browser
laden nur die Dateien, die eine Seite nutzt.

## Sicherheit

Der erste Penetrationstest des Themes fand fünf Probleme, alle sind behoben. Das
wichtigste: Ein präparierter Suchlink brachte den Browser-Tab zum Absturz. Die
Shortcodes `wavedrom` und `jsxgraph` nehmen kein `url` mehr an, weil beide
Bibliotheken Code aus ihrer Quelle ausführen können.

## Korrekturen

- Die Beschriftung eines primären Buttons, der ein Link ist, bleibt im Dunkeln
  beim Überfahren weiß.
- Das Theme nennt Hugo 0.158.0 als Mindestversion. Ältere Versionen können es nicht
  bauen.
- Die Prüfsummendatei eines Releases funktioniert mit `sha256sum -c`.

## Aktualisieren

Die meisten Websites müssen nichts ändern. Wer `wavedrom` oder `jsxgraph` mit `url`
nutzt, lädt die Datei herunter, prüft sie und verwendet `src`. Wer Hugo auf eine Version unter 0.158.0
festgelegt hat, aktualisiert zuerst Hugo. Wer in eigenem CSS eine der drei Dateien
`source-sans-3-latin-*-normal.woff2` nennt, verwendet jetzt
`source-sans-3-latin-variable.woff2`.

Archiv, Prüfsumme und Stückliste stehen im
[GitHub-Release v0.6.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.0).
