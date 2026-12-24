+++
title = "v0.5.0 — marque v4.0.0 et kitchen sink"
description = "Le thème applique la marque projectious.work v4.0.0, montre tous les composants sur une page et accepte une Content Security Policy stricte."
date = 2026-12-25T00:00:00+01:00
author = "projectious.work"
tags = ["release", "brand", "accessibility"]
aliases = ["/blog/release-v0-5-0/"]
+++

v0.5.0 applique la marque projectious.work v4.0.0. Un
[kitchen sink](/docs/examples/kitchen-sink/) montre tous les composants sur une page
et les trois apparences côte à côte.

## Marque

Les étiquettes, l'anneau de focus, les fonds sombres et les couleurs du terminal
suivent l'export de la marque ; un contrôle les compare avant chaque version. Les
noms de jetons terminés par `-light`, `-navy` ou `-deep` fixent une apparence quel
que soit le mode de couleur. Voir
[Tailwind et jetons de design](/docs/features/tailwind/).

## Sécurité

Le thème ne contient plus de script en ligne. Un site peut donc employer une Content
Security Policy. La version comprend une nomenclature logicielle, et la conversion
optionnelle des notebooks emploie des versions sans vulnérabilité connue.

## Corrections

- Les images et enregistrements fonctionnent dans toutes les langues.
- La palette de commandes s'ouvre sur les pages avec un enregistrement.
- Les enregistrements de terminal emploient les couleurs de la marque.
- Molécules, algorithmes et mathématiques interactives sont lisibles en mode sombre.
- Les chronogrammes tiennent sur un écran étroit.

## Mise à jour

Les anciens noms de jetons restent valables. Navy est désormais aussi l'apparence
sombre sans JavaScript ; `darkSurface = "deep"` conserve la plus sombre. Pour les
notebooks, réinstallez l'environnement depuis `scripts/requirements.txt`.

L'archive, sa somme de contrôle et la nomenclature se trouvent dans la
[version GitHub v0.5.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.5.0).
