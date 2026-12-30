# Abhängigkeiten und SBOM

> Build-Werkzeuge, Browserbibliotheken, Versionen und Lizenzen.


| Komponente | Version | Verwendung |
|---|---:|---|
| Hugo | ab 0.158.0; getestet 0.173.2 | Build |
| Go | 1.22 | Modulauflösung |
| Tailwind CLI | 4.3.3 | CSS-Build |
| `sass-embedded` | 2.2.0 | Dart Sass für das SCSS der Beispielseite |
| Playwright | 1.62.1 | Browsertests |
| ESLint | 10.17.0 | Linting und Sicherheitsanalyse der Skripte |
| Tabler Icons | 3.31.0 | vollständiger Symbolkatalog |
| Plus Jakarta Sans | 2.071 | gebündelte Schrift für Überschriften |
| Source Sans 3 | 3.052R | gebündelte Schrift für Fließtext |
| IBM Plex Mono | 2.5.0 | gebündelte Schriftschnitte für Code |
| FlexSearch | 0.8.143 | lokale Suche |
| KaTeX | 0.18.4 | Mathematik |
| Mermaid | 11.16.1 | Diagramme |
| asciinema-player | 3.17.0 | Terminal-Aufzeichnungen |
| nbconvert | 7.18.0 | optionale Notebook-Konvertierung |

Exakte npm-Transitive stehen in `package-lock.json`, Browser-Pins in
`data/cdn.yaml`, Python-Pins in `scripts/requirements.txt`. Die Seiten laden die Browser-Dateien mit
den Prüfsummen aus `data/cdnIntegrity.yaml`. IBM Plex Mono enthält
normale und kursive Schnitte in 400, 500, 600 und 700. Dadurch verwendet die
Syntaxhervorhebung echte Schriftschnitte statt vom Browser synthetisierter
Varianten. Schrift- und FlexSearch-Lizenzen werden mit den Assets ausgeliefert.

Source Sans 3 und IBM Plex Mono sind die unveränderten Dateien von Adobe und IBM.
Erstelle davon keine Teilmengen: „Source“ und „Plex“ sind reservierte Namen, die
eine geänderte Schrift nicht tragen darf. `scripts/vendor-fonts.sh` prüft jede
Schriftdatei gegen ihren festen Hash.

`scripts/build-sbom.mjs` erzeugt die Stückliste im Format CycloneDX. Sie liegt
als `sbom.cdx.json` im Release-Archiv. `scripts/security-scan.sh`
prüft auf Geheimnisse, bekannte Schwachstellen und unzulässige Lizenzen.


---
Quelle: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.1/de/docs/dependencies/index.md
