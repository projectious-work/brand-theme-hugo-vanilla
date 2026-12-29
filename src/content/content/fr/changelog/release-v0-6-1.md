+++
title = "v0.6.1 — diagrammes plus sûrs et carte de chaleur bleue"
description = "Un diagramme d'un autre serveur ne peut plus rediriger une page ni exécuter du code, les cartes de chaleur ont une seule échelle de couleur et les liens avec une esperluette fonctionnent."
date = 2026-12-29T12:00:00+01:00
author = "projectious.work"
tags = ["release", "security"]
aliases = ["/blog/release-v0-6-1/"]
+++

v0.6.1 comble des failles trouvées par deux tests d'intrusion et corrige deux défauts
visibles.

## Sécurité

- Le build s'arrête si un dessin D2, Graphviz ou Typst contient un formulaire, un
  réglage de page comme `<meta>` ou un attribut `data-`. Auparavant, une source D2 d'un
  autre serveur pouvait rediriger les lecteurs ou exécuter du code.
- Les fichiers de jsDelivr ont des empreintes : le navigateur refuse un fichier modifié.
- La feuille de style de pseudocode.js fait partie du thème et ne charge plus de fichier
  d'un second serveur.
- Un jeu de données ne peut plus faire contacter une adresse par le navigateur au moyen
  d'une colonne de couleur.

## Corrections

- Les cartes de chaleur et les autres graphiques avec une colonne de couleur numérique
  utilisent une échelle bleue de la marque. La couleur la plus forte a la valeur la plus
  élevée.
- Les liens et images en Markdown conservent un `&` dans leur adresse.
- La documentation indique où une page avec `private = true` apparaît encore. Voir
  [Recherche](/docs/features/search/).

## Mise à jour

La plupart des sites n'ont rien à changer. Si le build s'arrête sur un diagramme,
retirez de sa source l'élément nommé dans le message.

L'archive, sa somme de contrôle et la nomenclature se trouvent dans la
[version GitHub v0.6.1](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.6.1).
