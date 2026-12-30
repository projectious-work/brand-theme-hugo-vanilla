# Dépendances et SBOM

> Outils de build, bibliothèques navigateur, versions et licences.


| Composant | Version | Usage |
|---|---:|---|
| Hugo | 0.158.0 minimum; testé 0.173.2 | build |
| Go | 1.22 | modules |
| Tailwind CLI | 4.3.3 | CSS |
| `sass-embedded` | 2.2.0 | Dart Sass pour le SCSS du site d'exemple |
| Playwright | 1.62.1 | tests navigateur |
| ESLint | 10.17.0 | lint et analyse de sécurité des scripts |
| Tabler Icons | 3.31.0 | catalogue complet d'icônes |
| Plus Jakarta Sans | 2.071 | police intégrée pour les titres |
| Source Sans 3 | 3.052R | police intégrée pour le texte |
| IBM Plex Mono | 2.5.0 | fontes intégrées pour le code |
| FlexSearch | 0.8.143 | recherche locale |
| KaTeX | 0.18.4 | mathématiques |
| Mermaid | 11.16.1 | diagrammes |
| asciinema-player | 3.17.0 | terminal |
| nbconvert | 7.18.0 | conversion optionnelle |

Les dépendances npm exactes sont dans `package-lock.json`, les versions navigateur
dans `data/cdn.yaml` et les versions Python dans `scripts/requirements.txt`.
Les pages chargent les fichiers du navigateur avec les empreintes de
`data/cdnIntegrity.yaml`.
IBM Plex Mono comprend les fontes droites et italiques de graisses 400, 500,
600 et 700. La coloration syntaxique utilise donc de vraies fontes plutôt que
des variantes synthétisées par le navigateur.

Source Sans 3 et IBM Plex Mono sont les fichiers inchangés d'Adobe et d'IBM. N'en
créez pas de sous-ensemble : « Source » et « Plex » sont des noms réservés qu'une
police modifiée ne peut pas porter. `scripts/vendor-fonts.sh` compare chaque
fichier de police avec son empreinte fixe.

`scripts/build-sbom.mjs` produit la nomenclature au format CycloneDX. Elle figure
dans l'archive de la version sous le nom `sbom.cdx.json`.
`scripts/security-scan.sh` recherche les secrets, les vulnérabilités connues et les
licences non autorisées.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.1/fr/docs/dependencies/index.md
