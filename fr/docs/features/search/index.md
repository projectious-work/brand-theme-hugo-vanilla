# Recherche

> Index généré, recherche d'en-tête et palette de commandes.


Hugo génère `/index.json` avec titres, descriptions, tags, contenu et titres H2/H3.
FlexSearch fonctionne localement dans le navigateur. `/` place le curseur dans la
recherche; `Ctrl`/`Cmd`+`K` ouvre la palette. Activez `SearchIndex` dans
`outputs.home`; `params.search = false` désactive la fonction.

`private = true` retire une page de la recherche, du sitemap, de `llms.txt`, des flux
RSS, de la barre latérale, de la palette de commandes et de la version imprimable de
sa section. Le réglage ne concerne que cette page ; pour une section entière, utilisez
`cascade` de Hugo. La barre latérale masque aussi les pages d'une section privée.

La page reste publiée. Son titre et son adresse restent aux endroits qui nomment des
pages voisines, par exemple l'aperçu de sa section et sa copie Markdown, les pages de tags, les
liens précédent et suivant, les chemins des résultats de recherche, le filtre par
section de la page de recherche et les liens entre traductions. Ce n'est pas un
contrôle d'accès.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/fr/docs/features/search/index.md
