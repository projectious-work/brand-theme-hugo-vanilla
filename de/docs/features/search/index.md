# Suche

> Generierter Suchindex, Kopfleisten-Suche und Befehlspalette.


Hugo erzeugt `/index.json` mit Titel, Beschreibung, Tags, Inhalt sowie H2/H3-
Überschriften. FlexSearch läuft lokal im Browser; ein externer Suchdienst ist nicht
nötig. `/` fokussiert die Suche, `Strg`/`Cmd`+`K` öffnet die Befehlspalette.

Aktivieren Sie `SearchIndex` in `outputs.home` und legen Sie eine Seite mit
`layout = "search"` an. `params.search = false` deaktiviert die Funktion.

`private = true` nimmt eine Seite aus der Suche, der Sitemap, `llms.txt`, den
RSS-Feeds, der Seitenleiste, der Befehlspalette und der Druckansicht ihres Bereichs.
Die Einstellung gilt nur für diese Seite; für einen ganzen Bereich dient `cascade`
von Hugo. Die Seitenleiste blendet auch die Seiten unter einem privaten Bereich aus.

Die Seite wird trotzdem veröffentlicht. Ihr Titel und ihre Adresse bleiben an Stellen,
die verwandte Seiten nennen, zum Beispiel in der Übersicht ihres Bereichs und deren
Markdown-Kopie, auf Tag-Seiten, in den Links zur vorherigen und nächsten Seite, in den
Pfaden der Suchergebnisse, im Bereichsfilter der Suchseite und in den Links zwischen
Übersetzungen. Das ist kein Zugriffsschutz.


---
Quelle: https://projectious-work.github.io/brand-theme-hugo-vanilla/de/docs/features/search/index.md
