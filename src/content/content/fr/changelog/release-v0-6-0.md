+++
title = "v0.6.0 — marque v4.3.0 et polices d'origine"
description = "Le texte, les liens, les contrôles et les graphiques sont plus lisibles, toutes les polices sont les fichiers inchangés de leurs éditeurs et cinq problèmes de sécurité sont corrigés."
date = 2026-12-29T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-6-0/"]
+++

v0.6.0 applique la marque projectious.work v4.3.0 et fournit ses polices dans leur
forme d'origine.

## Marque

Dans Navy et Deep, le texte secondaire et atténué, les liens et les textes d'état
sont plus clairs. Les liens et le texte d'accent ont leurs propres jetons,
`--color-text-link` et `--color-text-accent`. La classe Tailwind `text-accent`
utilise le second. Les bordures des contrôles atteignent un contraste de 3:1 et les
graphiques ont une couleur par série. Voir [Tailwind et jetons de
design](/docs/features/tailwind/).

## Polices

Toutes les polices sont les fichiers inchangés de leurs éditeurs. Les versions
précédentes contenaient des fichiers réduits aux caractères latins, qui ne peuvent
pas porter les noms réservés de Source Sans 3 et IBM Plex Mono. Les fichiers
d'origine sont plus lourds ; le navigateur ne charge que ceux qu'une page utilise.

## Sécurité

Le premier test d'intrusion du thème a trouvé cinq problèmes, tous corrigés. Le plus
important : un lien de recherche préparé faisait planter l'onglet du navigateur. Les
shortcodes `wavedrom` et `jsxgraph` n'acceptent plus `url`, car les deux
bibliothèques peuvent exécuter du code de leur source.

## Corrections

- Une page réglée sur clair a des menus et dialogues clairs sur un système sombre.
- Le libellé d'un bouton principal qui est un lien reste blanc au survol en mode
  sombre.
- Le thème indique Hugo 0.158.0 comme version minimale. Les versions plus anciennes
  ne peuvent pas le construire.
- Le fichier de somme de contrôle d'une version fonctionne avec `sha256sum -c`.

## Mise à jour

La plupart des sites n'ont rien à changer. Si une page utilise `wavedrom` ou
`jsxgraph` avec `url`, téléchargez le fichier, vérifiez-le et utilisez `src`. Si
votre build fixe une version de Hugo inférieure à 0.158.0, mettez d'abord Hugo à
jour. Si votre CSS cite un fichier de Source Sans 3 ou Plus Jakarta Sans à graisse
fixe, utilisez `source-sans-3-latin-variable.woff2` ou
`plus-jakarta-sans-latin-variable.woff2`.

L'archive, sa somme de contrôle et la nomenclature se trouvent dans la
[version GitHub v0.6.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.0).
