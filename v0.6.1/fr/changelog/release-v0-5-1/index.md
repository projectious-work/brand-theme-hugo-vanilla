# v0.5.1 — compatible avec la version actuelle de Hugo

> La documentation et ses archives se construisent avec Hugo 0.170 et plus récent, et le thème n'exige plus Hugo Extended.


Avec v0.5.1, la documentation se construit avec la version actuelle de Hugo.
L'apparence et la configuration du thème ne changent pas.

## Hugo 0.170 et plus récent

Hugo 0.170 a supprimé LibSass et l'édition Extended. La documentation et ses
archives compilent désormais leur SCSS avec
[Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass). Le thème lui-même ne
contient pas de SCSS : l'édition standard de Hugo suffit.

## Corrections

- Les scripts de build affichent l'erreur d'un build Hugo en échec.
- Le script de déploiement reprend un push qui avait échoué.
- Les licences de Source Sans 3 et IBM Plex Mono citent Adobe et IBM.

## Mise à jour

La plupart des sites n'ont rien à changer. Un site qui compile son propre SCSS avec
`css.Sass` a besoin de Dart Sass dans le `PATH` avec Hugo 0.170 ou plus récent. Voir
le [guide du développeur](/docs/developer-guide/).

L'archive, sa somme de contrôle et la nomenclature se trouvent dans la
[version GitHub v0.5.1](https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.5.1).


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.1/fr/changelog/release-v0-5-1/index.md
