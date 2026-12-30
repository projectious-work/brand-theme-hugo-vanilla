+++
title = "v0.7.0 — les pages privées quittent llms.txt, les graphiques lisent JSON"
description = "Une page avec private = true ne figure plus dans llms.txt, les flux RSS et la version imprimable, et les graphiques dessinent les nombres de JSON, YAML et TOML."
date = 2026-12-30T12:00:00+01:00
author = "projectious.work"
tags = ["release"]
aliases = ["/blog/release-v0-7-0/"]
+++

Avec v0.7.0, `private = true` agit dans toutes les listes générées et les graphiques à
partir de JSON fonctionnent.

## Pages privées

- Une page avec `private = true` ne figure plus dans `llms.txt`, les flux RSS et la
  version imprimable de sa section. Auparavant, elle ne manquait que dans la recherche,
  le sitemap, la barre latérale et la palette de commandes.
- Dans `llms.txt`, les pages publiques d'une section privée sont sous « Facultatif ».
- La page reste publiée et des pages voisines la mentionnent. Voir
  [Recherche](/docs/features/search/).

## Corrections

- `plot` dessine les nombres, les booléens et les valeurs vides de JSON, YAML et TOML.
  Auparavant, le graphique et tous les suivants de la page restaient vides.
- Un long texte dans la colonne de couleur d'un graphique ne bloque plus l'onglet du
  navigateur.

## Mise à jour

La plupart des sites n'ont rien à changer. Si une page privée doit rester dans le flux
ou dans `llms.txt`, retirez-en `private = true`.

L'archive, sa somme de contrôle et la nomenclature se trouvent dans la
[version GitHub v0.7.0](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.7.0).
