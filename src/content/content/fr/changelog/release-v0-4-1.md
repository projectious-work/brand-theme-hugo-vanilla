+++
title = "v0.4.1 — menu principal sur téléphone et anneau de focus de la marque"
description = "Toutes les entrées du menu principal sont accessibles sur petit écran, l'en-tête tient jusqu'à 320px et l'anneau de focus renforcé suit la marque."
date = 2026-12-24T18:00:00+01:00
author = "projectious.work"
tags = ["release", "navigation", "accessibility"]
aliases = ["/blog/release-v0-4-1/"]
+++

v0.4.1 corrige la navigation sur téléphone et tablette et remet deux détails
d'accessibilité en accord avec la marque. Aucune configuration ne change.

## Navigation sur petit écran

Sous 1024px, chaque page affiche le bouton de menu. Le panneau liste d'abord le
menu principal puis, sur les pages de documentation, la barre latérale. Il s'ouvre
sous l'en-tête même lorsqu'une annonce est visible, et `Esc` le ferme.

Toutes les commandes de l'en-tête restent visibles jusqu'à 320px. Les libellés
deviennent des icônes et le lien vers le dépôt passe dans le panneau.

## Accessibilité

L'anneau de focus renforcé est un contour Midnight de deux pixels, espacé de deux
pixels, en modes clair et sombres. Il n'utilise plus la couleur d'accent, qui
signale l'état actif. Les étiquettes d'accent atteignent 8,54:1 en mode clair, au
lieu de 4,10:1.

L'archive et sa somme de contrôle se trouvent dans la
[version GitHub v0.4.1](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.4.1).
