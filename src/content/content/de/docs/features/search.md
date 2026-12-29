+++
title = "Suche"
description = "Generierter Suchindex, Kopfleisten-Suche und Befehlspalette."
weight = 60
icon = "search"
+++

Hugo erzeugt `/index.json` mit Titel, Beschreibung, Tags, Inhalt sowie H2/H3-
Überschriften. FlexSearch läuft lokal im Browser; ein externer Suchdienst ist nicht
nötig. `/` fokussiert die Suche, `Strg`/`Cmd`+`K` öffnet die Befehlspalette.

Aktivieren Sie `SearchIndex` in `outputs.home` und legen Sie eine Seite mit
`layout = "search"` an. `params.search = false` deaktiviert die Funktion.

`private = true` nimmt eine Seite aus der Suche, der Sitemap, `llms.txt`, den
RSS-Feeds, der Seitenleiste, der Befehlspalette und der Druckansicht ihres Bereichs.
Die Einstellung gilt nur für diese Seite; für einen ganzen Bereich dient `cascade`
von Hugo. Die Seite wird trotzdem veröffentlicht, und die Übersicht ihres Bereichs
verlinkt sie weiterhin. Das ist kein Zugriffsschutz.
