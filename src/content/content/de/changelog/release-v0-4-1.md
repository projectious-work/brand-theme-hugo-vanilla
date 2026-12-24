+++
title = "v0.4.1 — Hauptmenü auf dem Smartphone und Fokusring der Marke"
description = "Alle Einträge des Hauptmenüs sind auf kleinen Bildschirmen erreichbar, die Kopfleiste passt bis 320px, und der starke Fokusring folgt der Marke."
date = 2026-12-24T18:00:00+01:00
author = "projectious.work"
tags = ["release", "navigation", "accessibility"]
aliases = ["/blog/release-v0-4-1/"]
+++

v0.4.1 korrigiert die Navigation auf Smartphones und Tablets und bringt zwei
Details der Barrierefreiheit wieder in Einklang mit der Marke. Die Konfiguration
bleibt unverändert.

## Navigation auf kleinen Bildschirmen

Unter 1024px zeigt jede Seite die Menü-Schaltfläche. Der Bereich listet zuerst das
Hauptmenü und auf Dokumentationsseiten darunter die Seitenleiste. Er öffnet sich
auch bei sichtbarer Ankündigung unterhalb der Kopfleiste; `Esc` schließt ihn.

Alle Bedienelemente der Kopfleiste bleiben bis 320px sichtbar. Beschriftungen
werden zu Symbolen, und der Link zum Repository wandert in den Bereich.

## Barrierefreiheit

Der starke Fokusring ist eine zwei Pixel breite Kontur in Midnight mit zwei Pixeln
Abstand, in hellen und dunklen Modi. Er nutzt nicht mehr die Akzentfarbe, die den
aktiven Zustand kennzeichnet. Akzent-Tags erreichen im hellen Modus 8,54:1 statt
4,10:1.

Archiv und Prüfsumme stehen im
[GitHub-Release v0.4.1](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.4.1).
