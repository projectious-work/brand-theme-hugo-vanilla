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

`private = true` retire une page de la recherche et du sitemap. La page reste
publiée : `llms.txt`, le flux RSS et la version imprimable de sa section la
contiennent toujours. Ce n'est pas un contrôle d'accès.
