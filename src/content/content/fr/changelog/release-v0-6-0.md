+++
title = "v0.6.0 — marque v4.2.0 et polices d'origine"
description = "Le texte, les liens et les couleurs d'état sont plus lisibles dans les apparences sombres, et Source Sans 3 et IBM Plex Mono sont les fichiers inchangés d'Adobe et d'IBM."
date = 2026-12-29T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-6-0/"]
+++

v0.6.0 applique la marque projectious.work v4.2.0 et fournit deux de ses polices
dans leur forme d'origine.

## Marque

Dans Navy et Deep, le texte secondaire et atténué, les liens et les textes d'état
sont plus clairs. Les liens et le texte d'accent ont leurs propres jetons,
`--color-text-link` et `--color-text-accent`. La classe Tailwind `text-accent`
utilise le second. Voir [Tailwind et jetons de design](/docs/features/tailwind/).

## Polices

Source Sans 3 et IBM Plex Mono sont les fichiers inchangés d'Adobe et d'IBM. Les
versions précédentes contenaient des fichiers réduits aux caractères latins, qui ne
peuvent pas porter les noms de police réservés. Les fichiers d'origine sont plus
lourds ; le navigateur ne charge que ceux qu'une page utilise.

## Sécurité

Le premier test d'intrusion du thème a trouvé cinq problèmes, tous corrigés. Le plus
important : un lien de recherche préparé faisait planter l'onglet du navigateur. Les
shortcodes `wavedrom` et `jsxgraph` n'acceptent plus `url`, car les deux
bibliothèques peuvent exécuter du code de leur source.

## Corrections

- Le libellé d'un bouton principal qui est un lien reste blanc au survol en mode
  sombre.
- Le thème indique Hugo 0.158.0 comme version minimale. Les versions plus anciennes
  ne peuvent pas le construire.
- Le fichier de somme de contrôle d'une version fonctionne avec `sha256sum -c`.

## Mise à jour

La plupart des sites n'ont rien à changer. Si une page utilise `wavedrom` ou
`jsxgraph` avec `url`, téléchargez le fichier, vérifiez-le et utilisez `src`. Si votre build fixe une version de Hugo
inférieure à 0.158.0, mettez d'abord Hugo à jour. Si votre CSS cite l'un des trois
fichiers `source-sans-3-latin-*-normal.woff2`, utilisez
`source-sans-3-latin-variable.woff2`.

L'archive, sa somme de contrôle et la nomenclature se trouvent dans la
[version GitHub v0.6.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.0).
