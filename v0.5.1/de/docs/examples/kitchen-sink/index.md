# Kitchen Sink

> Alle Komponenten des Themes auf einer Seite, zur Sichtprüfung in Hell, Navy und Tief.


Diese Seite dient zur Prüfung, wenn sich Tokens oder Komponenten ändern. Farbmodus
und Barrierefreiheit lassen sich im Kopfbereich umschalten; jede Komponente muss
folgen. Die Felder oben zeigen immer alle drei Darstellungen.

## Typografie

### Überschrift, Ebene drei

#### Überschrift, Ebene vier

Fließtext mit **fett**, *kursiv* und `Code im Text` und einem [Link zur Funktionsübersicht](../features/_index.md).

> Ein Zitat hat eine eigene Markierung und behält die Lesegröße.

- Ein Listenpunkt
- Ein zweiter Punkt
  - Ein verschachtelter Punkt

1. Erster Schritt
2. Zweiter Schritt

| Token | Rolle | Verwendungen |
|---|---|---:|
| `--color-bg` | Seite | 12 |
| `--color-surface` | Erhöhte Fläche | 8 |

{{< term "module" >}} · {{< term "page-bundle" >}}

## Buttons, Badges und Symbole

{{< button label="Dokumentation lesen" href="/docs/" >}}
{{< button label="Suchen" href="/search/" variant="secondary" icon="search" >}}

{{< badge "neutral" >}} {{< badge label="accent" variant="accent" >}}

{{< data-badges src="data/component-badges.yaml" >}}{{< /data-badges >}}

{{< icon "brand-github" >}} {{< icon "printer" >}} {{< icon "accessible" >}}
{{< icon "versions" >}} {{< icon "book" >}}

## Hinweise

{{< callout type="info" >}}Eine Information, die Leser brauchen.{{< /callout >}}
{{< callout type="success" >}}Der Build war erfolgreich.{{< /callout >}}
{{< callout type="warning" >}}Änderungen vor der Veröffentlichung ansehen.{{< /callout >}}
{{< callout type="error" >}}Die verlinkte Seite wurde nicht gefunden.{{< /callout >}}
{{< callout type="important" >}}Die alte Version behalten, bis die neue geprüft ist.{{< /callout >}}

## Karten

{{< cards cols="3" >}}
  {{< card title="Schreiben" subtitle="Seiten mit Markdown verfassen." link="/docs/guides/" icon="file-code" >}}
  {{< card title="Konfiguration" subtitle="Ausgaben und Funktionen wählen." link="/docs/configuration/" icon="list" >}}
  {{< card title="Funktionen" subtitle="Jede Komponente im Detail." link="/docs/features/" icon="book" >}}
{{< /cards >}}

{{< card-list src="data/roadmap.json" key="phases" >}}{{< /card-list >}}

## Struktur

{{< tabs items="npm, Go" >}}
  {{< tab >}}```sh
npm install
```{{< /tab >}}
  {{< tab >}}```sh
go mod download
```{{< /tab >}}
{{< /tabs >}}

{{< steps >}}
  {{% step title="Installieren" %}}
Das Theme als Hugo-Modul einbinden.
  {{% /step %}}
  {{% step title="Prüfen" %}}
Die Website bauen und jeden Farbmodus prüfen.
  {{% /step %}}
{{< /steps >}}

{{< details title="Was enthält der Suchindex?" >}}
Titel, Beschreibungen, Pfade, Tags, Überschriften und Seitentext.
{{< /details >}}

{{< filetree >}}
  {{< folder name="content" >}}
    {{< file name="_index.md" >}}
    {{< folder name="docs" >}}
      {{< file name="installation.md" >}}
    {{< /folder >}}
  {{< /folder >}}
{{< /filetree >}}

## Code und Terminal

```js {filename="theme.js" linenos=table hl_lines=[3]}
// Die tiefe dunkle Fläche wählen
const html = document.documentElement;
html.setAttribute("data-surface", "deep");
```

{{< terminal title="build" >}}
$ hugo --minify
✓ Search index generated
⚠ Review two external links
Build completed in 284 ms
{{< /terminal >}}

{{< asciinema src="/casts/theme-tour.cast" rows="8" cols="80" idleTimeLimit="1.5" >}}

{{< notebook "theme-demo" >}}

## Daten

{{< data-table src="data/releases.csv"
    columns-src="data/release-columns.yaml"
    search=true sort=true filter=true
    label="Theme-Versionen" >}}{{< /data-table >}}

{{< chart src="data/graphics-adoption.csv" type="bar"
    title="Projekte mit generierten Grafiken" x-label="Quartal" y-label="Projekte" >}}

{{< plot src="data/plot-series.csv" type="bar" x="quarter" y="projects"
    title="Projekte pro Quartal" x-label="Quartal" y-label="Projekte" >}}{{< /plot >}}

## Bilder und Diagramme

{{< image src="/img/sunrise-brand.svg"
    alt="Orangefarbener Sonnenaufgang über blauen Bergen"
    caption="Ein Sonnenaufgang in den Markenfarben" >}}

```mermaid
flowchart LR
  A[Markdown] --> B[Hugo] --> C[Statische Website]
```

{{< diagram renderer="d2" src="graphics/network-topology.d2"
    alt="Campusnetz vom Internet über Firewall und redundante Core-Switches zu DMZ, Benutzer-VLANs und einer per VPN angebundenen Außenstelle"
    caption="Ein Campusnetz, gezeichnet mit D2." >}}

{{< wavedrom src="graphics/clock-bus.json5" title="Takt und Anfragebus" >}}{{< /wavedrom >}}

{{< smiles value="CC(=O)OC1=CC=CC=C1C(=O)O" title="Struktur von Aspirin" >}}{{< /smiles >}}

## Mathematik und Algorithmen

Eine Formel im Satz: \\( t_{build} < 1s \\)

$$
T_{publish} = T_{build} + T_{verify} + T_{deploy}
$$

{{< jsxgraph src="graphics/math-construction.json"
    title="Interaktive Umkreiskonstruktion" >}}{{< /jsxgraph >}}

{{< pseudocode src="graphics/binary-search.pseudo"
    caption="Binäre Suche" >}}{{< /pseudocode >}}


---
Quelle: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.5.1/de/docs/examples/kitchen-sink/index.md
