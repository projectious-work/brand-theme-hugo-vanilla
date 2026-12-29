# Tailwind et jetons de design

> Employer l'intégration Tailwind et les jetons projectious.work.


Les auteurs Markdown n'ont pas besoin de Tailwind. Les développeurs de templates
peuvent utiliser `font-display`, `font-sans`, `font-mono`, `bg-page`, `bg-surface`,
`bg-subtle`, `bg-terminal`, `text-hi`, `text-lo`, `text-accent`,
`border-default` et `border-accent`. `build.buildStats.enable = true` est requis.
Tous les jetons CSS figurent dans `assets/css/brand-tokens.css`, fondé sur le
[système de design projectious.work](https://github.com/projectious-work/brand)
v4.0.0. `scripts/check-brand-tokens.mjs` compare chaque jeton avec l'export de la
marque. Le système de design App de la marque concerne les applications et ne fait
pas partie de ce thème.

Le mode sombre a deux fonds : navy par défaut, et le fond profond avec
`data-surface="deep"` sur `<html>`. Les noms terminés par `-light`, `-navy` ou
`-deep`, comme `--color-bg-navy` ou `--tag-text-deep`, fixent une apparence quel
que soit le mode de couleur.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.5.1/fr/docs/features/tailwind/index.md
