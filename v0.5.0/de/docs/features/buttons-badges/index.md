# Buttons und Badges

> Verlinkte Aktionen und kompakte Statuskennzeichnungen.


## Buttons

{{< button label="Dokumentation lesen" href="/de/docs/" >}}

```md
{{</* button label="Dokumentation lesen" href="/de/docs/" */>}}
```

## Badges

{{< badge "v0.3" >}} {{< badge label="aktuell" variant="accent" >}}

```md
{{</* badge "v0.3" */>}}
{{</* badge label="aktuell" variant="accent" */>}}
```

### Tag-Farben

Die Marke legt Hintergrund und Text als Paar fest. Ein Hintergrund gehört immer
zum Text desselben Paars. Das Token folgt dem Farbmodus; mit `-light`, `-navy`
oder `-deep` am Namen gilt eine feste Darstellung.

| Paar | Tokens | Hell | Dunkel Navy | Dunkel tief |
|---|---|---:|---:|---:|
| Neutral | `--tag-bg`, `--tag-text` | 9,75:1 | 8,74:1 | 10,05:1 |
| Akzent | `--tag-bg-accent`, `--tag-text-accent` | 8,56:1 | 6,79:1 | 6,79:1 |

Alle Paare liegen über den 4,5:1, die WCAG 2.2 AA für Text verlangt. Die
[Kitchen Sink](../examples/kitchen-sink.md) zeigt sie nebeneinander.


---
Quelle: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.5.0/de/docs/features/buttons-badges/index.md
