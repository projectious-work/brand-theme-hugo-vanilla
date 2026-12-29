+++
title = "Recherche"
description = "Index généré, recherche d'en-tête et palette de commandes."
weight = 60
icon = "search"
+++

Hugo génère `/index.json` avec titres, descriptions, tags, contenu et titres H2/H3.
FlexSearch fonctionne localement dans le navigateur. `/` place le curseur dans la
recherche; `Ctrl`/`Cmd`+`K` ouvre la palette. Activez `SearchIndex` dans
`outputs.home`; `params.search = false` désactive la fonction.

`private = true` retire une page de la recherche, du sitemap, de `llms.txt`, des flux
RSS, de la barre latérale, de la palette de commandes et de la version imprimable de
sa section. Le réglage ne concerne que cette page ; pour une section entière, utilisez
`cascade` de Hugo. La page reste publiée et l'aperçu de sa section la mentionne
toujours. Ce n'est pas un contrôle d'accès.
