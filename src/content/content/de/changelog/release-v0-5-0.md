+++
title = "v0.5.0 — Brand v4.0.0 und Kitchen Sink"
description = "Das Theme setzt die projectious.work-Marke v4.0.0 um, zeigt alle Komponenten auf einer Seite und unterstützt eine strenge Content Security Policy."
date = 2026-12-25T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-5-0/"]
+++

v0.5.0 setzt die projectious.work-Marke v4.0.0 um. Eine
[Kitchen Sink](/docs/examples/kitchen-sink/) zeigt alle Komponenten auf einer Seite
und alle drei Darstellungen nebeneinander.

## Marke

Tags, Fokusring, dunkle Flächen und Terminalfarben folgen dem Export der Marke; eine
Prüfung vor jedem Release vergleicht sie. Token-Namen mit `-light`, `-navy` oder
`-deep` am Ende zeigen eine Darstellung unabhängig vom Farbmodus. Siehe
[Tailwind und Design-Tokens](/docs/features/tailwind/).

## Sicherheit

Das Theme enthält keine Inline-Skripte mehr. Websites können deshalb eine Content
Security Policy einsetzen. Zum Release gehört eine Software-Stückliste, und die
optionale Notebook-Konvertierung nutzt Versionen ohne bekannte Schwachstellen.

## Korrekturen

- Bilder und Aufzeichnungen funktionieren auf Seiten in jeder Sprache.
- Die Befehlspalette öffnet sich auch auf Seiten mit einer Terminal-Aufzeichnung.
- Terminal-Aufzeichnungen verwenden die Farben der Marke.
- Moleküle, Algorithmen und interaktive Mathematik sind im dunklen Modus lesbar.
- Zeitdiagramme passen auf schmale Bildschirme.

## Aktualisieren

Bisherige Token-Namen gelten weiter. Navy ist jetzt auch ohne JavaScript die dunkle
Darstellung; `darkSurface = "deep"` behält die dunklere. Wer Notebooks konvertiert,
installiert die Umgebung aus `scripts/requirements.txt` neu.

Archiv, Prüfsumme und Stückliste stehen im
[GitHub-Release v0.5.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.5.0).
