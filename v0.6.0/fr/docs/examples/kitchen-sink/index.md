# Kitchen Sink

> Tous les composants du thème sur une page, pour un contrôle visuel en clair, navy et profond.


Cette page sert à vérifier un changement de jeton ou de composant. Le mode de couleur
et les options d'accessibilité se règlent dans l'en-tête ; chaque composant doit
suivre. Les panneaux ci-dessus montrent toujours les trois apparences.

## Typographie

### Titre de niveau trois

#### Titre de niveau quatre

Texte courant avec du **gras**, de l'*italique* et du `code` et un [lien vers la liste des fonctionnalités](../features/_index.md).

> Une citation a son propre repère et garde la taille de lecture.

- Un élément de liste
- Un deuxième élément
  - Un élément imbriqué

1. Première étape
2. Deuxième étape

| Jeton | Rôle | Emplois |
|---|---|---:|
| `--color-bg` | Page | 12 |
| `--color-surface` | Surface surélevée | 8 |

{{< term "module" >}} · {{< term "page-bundle" >}}

## Boutons, badges et icônes

{{< button label="Lire la documentation" href="/docs/" >}}
{{< button label="Rechercher" href="/search/" variant="secondary" icon="search" >}}

{{< badge "neutral" >}} {{< badge label="accent" variant="accent" >}}

{{< data-badges src="data/component-badges.yaml" >}}{{< /data-badges >}}

{{< icon "brand-github" >}} {{< icon "printer" >}} {{< icon "accessible" >}}
{{< icon "versions" >}} {{< icon "book" >}}

## Encadrés

{{< callout type="info" >}}Une information dont le lecteur a besoin.{{< /callout >}}
{{< callout type="success" >}}La compilation a réussi.{{< /callout >}}
{{< callout type="warning" >}}Vérifiez les changements avant publication.{{< /callout >}}
{{< callout type="error" >}}La page liée est introuvable.{{< /callout >}}
{{< callout type="important" >}}Gardez l'ancienne version jusqu'à la vérification de la nouvelle.{{< /callout >}}

## Cartes

{{< cards cols="3" >}}
  {{< card title="Rédaction" subtitle="Écrire des pages en Markdown." link="/docs/guides/" icon="file-code" >}}
  {{< card title="Configuration" subtitle="Choisir les sorties et les fonctions." link="/docs/configuration/" icon="list" >}}
  {{< card title="Fonctionnalités" subtitle="Chaque composant en détail." link="/docs/features/" icon="book" >}}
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
  {{% step title="Installer" %}}
Ajouter le thème comme module Hugo.
  {{% /step %}}
  {{% step title="Vérifier" %}}
Compiler le site et contrôler chaque mode de couleur.
  {{% /step %}}
{{< /steps >}}

{{< details title="Que contient l'index de recherche ?" >}}
Titres, descriptions, chemins, étiquettes et texte des pages.
{{< /details >}}

{{< filetree >}}
  {{< folder name="content" >}}
    {{< file name="_index.md" >}}
    {{< folder name="docs" >}}
      {{< file name="installation.md" >}}
    {{< /folder >}}
  {{< /folder >}}
{{< /filetree >}}

## Code et terminal

```js {filename="theme.js" linenos=table hl_lines=[3]}
// Choisir le fond sombre profond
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

## Données

{{< data-table src="data/releases.csv"
    columns-src="data/release-columns.yaml"
    search=true sort=true filter=true
    label="Versions du thème" >}}{{< /data-table >}}

{{< chart src="data/graphics-adoption.csv" type="bar"
    title="Projets avec graphiques générés" x-label="Trimestre" y-label="Projets" >}}

{{< plot src="data/plot-series.csv" type="bar" x="quarter" y="projects"
    title="Projets par trimestre" x-label="Trimestre" y-label="Projets" >}}{{< /plot >}}

## Images et diagrammes

{{< image src="/img/sunrise-brand.svg"
    alt="Lever de soleil orange sur des montagnes bleu nuit"
    caption="Un lever de soleil aux couleurs de la marque" >}}

```mermaid
flowchart LR
  A[Markdown] --> B[Hugo] --> C[Site statique]
```

{{< diagram renderer="d2" src="graphics/network-topology.d2"
    alt="Réseau de campus, d'Internet au pare-feu et aux commutateurs redondants, vers une DMZ, des VLAN utilisateurs et une agence reliée par VPN"
    caption="Un réseau de campus dessiné avec D2." >}}

{{< wavedrom src="graphics/clock-bus.json5" title="Horloge et bus de requêtes" >}}{{< /wavedrom >}}

{{< smiles value="CC(=O)OC1=CC=CC=C1C(=O)O" title="Structure de l'aspirine" >}}{{< /smiles >}}

## Mathématiques et algorithmes

Une formule dans la phrase : \\( t_{build} < 1s \\)

$$
T_{publish} = T_{build} + T_{verify} + T_{deploy}
$$

{{< jsxgraph src="graphics/math-construction.json"
    title="Construction interactive du cercle circonscrit" >}}{{< /jsxgraph >}}

{{< pseudocode src="graphics/binary-search.pseudo"
    caption="Recherche dichotomique" >}}{{< /pseudocode >}}


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.0/fr/docs/examples/kitchen-sink/index.md
