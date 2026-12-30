# Kitchen Sink

> Every component of the theme on one page, for a visual check in light, navy and deep.


Use this page to check a change to the tokens or to a component. Switch the colour
mode and the accessibility options in the header; every component must follow. The
panels above always show all three appearances.

## Typography

### Heading, level three

#### Heading, level four

Body text with **bold**, *italic* and `inline code` and a [link to the feature overview](../features/_index.md).

> A quotation has its own marker and keeps the reading size.

- An unordered item
- A second item
  - A nested item

1. First step
2. Second step

| Token | Role | Uses |
|---|---|---:|
| `--color-bg` | Page | 12 |
| `--color-surface` | Raised surface | 8 |

{{< term "module" >}} · {{< term "page-bundle" >}}

## Buttons, badges and icons

{{< button label="Read the documentation" href="/docs/" >}}
{{< button label="Search" href="/search/" variant="secondary" icon="search" >}}

{{< badge "neutral" >}} {{< badge label="accent" variant="accent" >}}

{{< data-badges src="data/component-badges.yaml" >}}{{< /data-badges >}}

{{< icon "brand-github" >}} {{< icon "printer" >}} {{< icon "accessible" >}}
{{< icon "versions" >}} {{< icon "book" >}}

## Callouts

{{< callout type="info" >}}Information a reader needs but did not ask for.{{< /callout >}}
{{< callout type="success" >}}The build completed successfully.{{< /callout >}}
{{< callout type="warning" >}}Preview changes before publishing them.{{< /callout >}}
{{< callout type="error" >}}The referenced page was not found.{{< /callout >}}
{{< callout type="important" >}}Keep the previous version until the new one is verified.{{< /callout >}}

## Cards

{{< cards cols="3" >}}
  {{< card title="Authoring" subtitle="Write pages with Markdown." link="/docs/guides/" icon="file-code" >}}
  {{< card title="Configuration" subtitle="Choose outputs and features." link="/docs/configuration/" icon="list" >}}
  {{< card title="Features" subtitle="Every component in detail." link="/docs/features/" icon="book" >}}
{{< /cards >}}

{{< card-list src="data/roadmap.json" key="phases" >}}{{< /card-list >}}

## Structure

{{< tabs items="npm, Go" >}}
  {{< tab >}}```sh
npm install
```{{< /tab >}}
  {{< tab >}}```sh
go mod download
```{{< /tab >}}
{{< /tabs >}}

{{< steps >}}
  {{% step title="Install" %}}
Add the theme as a Hugo Module.
  {{% /step %}}
  {{% step title="Verify" %}}
Build the site and check every colour mode.
  {{% /step %}}
{{< /steps >}}

{{< details title="What does the search index contain?" >}}
Titles, descriptions, breadcrumbs, tags, headings and page text.
{{< /details >}}

{{< filetree >}}
  {{< folder name="content" >}}
    {{< file name="_index.md" >}}
    {{< folder name="docs" >}}
      {{< file name="installation.md" >}}
    {{< /folder >}}
  {{< /folder >}}
{{< /filetree >}}

## Code and terminal

```js {filename="theme.js" linenos=table hl_lines=[3]}
// Select the deep dark surface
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

## Data

{{< data-table src="data/releases.csv"
    columns-src="data/release-columns.yaml"
    search=true sort=true filter=true
    label="Theme releases" >}}{{< /data-table >}}

{{< chart src="data/graphics-adoption.csv" type="bar"
    title="Projects using generated graphics" x-label="Quarter" y-label="Projects" >}}

{{< plot src="data/plot-series.csv" type="bar" x="quarter" y="projects"
    title="Projects by quarter" x-label="Quarter" y-label="Projects" >}}{{< /plot >}}

## Images and diagrams

{{< image src="/img/sunrise-brand.svg"
    alt="Orange sunrise over layered navy mountains"
    caption="A brand-colour sunrise illustration" >}}

```mermaid
flowchart LR
  A[Markdown] --> B[Hugo] --> C[Static site]
```

{{< diagram renderer="d2" src="graphics/network-topology.d2"
    alt="Top-down campus topology from the Internet through an edge firewall and redundant core switches to a DMZ, user VLANs and a VPN-connected branch"
    caption="A campus topology rendered with D2." >}}

{{< wavedrom src="graphics/clock-bus.json5" title="Clock and request bus timing" >}}{{< /wavedrom >}}

{{< smiles value="CC(=O)OC1=CC=CC=C1C(=O)O" title="Aspirin structure" >}}{{< /smiles >}}

## Mathematics and algorithms

Inline mathematics stays in the sentence: \\( t_{build} < 1s \\)

$$
T_{publish} = T_{build} + T_{verify} + T_{deploy}
$$

{{< jsxgraph src="graphics/math-construction.json"
    title="Interactive circumcircle construction" >}}{{< /jsxgraph >}}

{{< pseudocode src="graphics/binary-search.pseudo"
    caption="Binary search" >}}{{< /pseudocode >}}


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.1/docs/examples/kitchen-sink/index.md
