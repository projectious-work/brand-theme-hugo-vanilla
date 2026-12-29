# En-tête et navigation

> Configurer liens principaux, recherche, langues, versions et icônes.


`menus.main` définit les liens principaux. Préférez `pageRef` pour une page locale
et `url` pour une destination externe. `params.github` ajoute l'icône GitHub.

Pour un autre service, ajoutez un SVG dans `assets/icons/` et un lien `.iconbtn`
avec un `aria-label` dans `partials/header.html`.

## Navigation sur petit écran

Sous 1024px, un bouton de menu remplace les liens principaux. Sur chaque page, il
ouvre un panneau qui affiche d'abord les entrées de `menus.main`, puis la barre
latérale sur les pages de documentation. `Esc` le ferme. Si votre site remplace
`partials/sidebar.html`, incluez-y `drawer-menu.html` ; s'il remplace
`_default/baseof.html`, incluez `nav-drawer.html` après l'en-tête.

## Groupes de la barre latérale

Lors de la première visite, tous les groupes sont fermés. Sous `[params]`,
`sidebarOpenDepth` définit le nombre de niveaux initialement ouverts : `0` est la
valeur par défaut et `1` ouvre le premier niveau. **Tout ouvrir** et **Tout
fermer** modifient l'arbre entier. Les choix individuels sont conservés dans le
stockage local du navigateur, par site et par langue, et survivent aux changements
de page. Le filtre n'ouvre les groupes correspondants que temporairement.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.5.1/fr/docs/features/header-navigation/index.md
