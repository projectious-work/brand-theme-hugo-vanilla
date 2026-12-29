+++
title = "Seitenkonfiguration (Frontmatter)"
description = "Navigation und optionale Funktionen einer Seite steuern."
weight = 20
icon = "file-settings"
+++

Frontmatter ist der TOML-Block zwischen `+++` am Anfang einer Markdown-Datei.

```toml
+++
title = "API-Referenz"       # Erforderlicher Seitentitel.
linkTitle = "API"            # Kurzer Navigationstitel.
description = "HTTP API."   # Zusammenfassung und Suchtext.
weight = 20                  # Reihenfolge in der Navigation.
icon = "code"               # Icon der Übersichtskarte.
toc = true                   # Rechte Inhaltsnavigation anzeigen.
cards = true                 # Karten für Unterseiten erzeugen.
hidden = false               # Seite in Karten anzeigen.
math = false                 # KaTeX auf dieser Seite laden.
private = false              # Seite in Suche und Übersichten aufnehmen.
+++
```
