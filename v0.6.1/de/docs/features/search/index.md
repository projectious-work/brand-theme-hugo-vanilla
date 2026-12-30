# Suche

> Generierter Suchindex, Kopfleisten-Suche und Befehlspalette.


Hugo erzeugt `/index.json` mit Titel, Beschreibung, Tags, Inhalt sowie H2/H3-
Überschriften. FlexSearch läuft lokal im Browser; ein externer Suchdienst ist nicht
nötig. `/` fokussiert die Suche, `Strg`/`Cmd`+`K` öffnet die Befehlspalette.

Aktivieren Sie `SearchIndex` in `outputs.home` und legen Sie eine Seite mit
`layout = "search"` an. `params.search = false` deaktiviert die Funktion.

`private = true` nimmt eine Seite aus der Suche und der Sitemap. Die Seite wird
trotzdem veröffentlicht: `llms.txt`, der RSS-Feed und die Druckansicht ihres
Bereichs enthalten sie weiterhin. Das ist kein Zugriffsschutz.


---
Quelle: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.1/de/docs/features/search/index.md
