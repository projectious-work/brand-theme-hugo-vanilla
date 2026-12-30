# Boutons et badges

> Ajouter des actions liées et des libellés d'état compacts.


## Boutons

{{< button label="Lire la documentation" href="/fr/docs/" >}}

```md
{{</* button label="Lire la documentation" href="/fr/docs/" */>}}
```

## Badges

{{< badge "v0.3" >}} {{< badge label="actuel" variant="accent" >}}

```md
{{</* badge "v0.3" */>}}
{{</* badge label="actuel" variant="accent" */>}}
```

### Couleurs des étiquettes

La marque définit le fond et le texte comme une paire. Un fond s'emploie
uniquement avec le texte de la même paire. Le jeton suit le mode de couleur ;
ajoutez `-light`, `-navy` ou `-deep` à son nom pour fixer une apparence.

| Paire | Jetons | Clair | Sombre navy | Sombre profond |
|---|---|---:|---:|---:|
| Neutre | `--tag-bg`, `--tag-text` | 9,75:1 | 8,74:1 | 10,05:1 |
| Accent | `--tag-bg-accent`, `--tag-text-accent` | 8,56:1 | 6,79:1 | 6,79:1 |

Toutes les paires dépassent les 4,5:1 exigés par WCAG 2.2 AA pour le texte. Le
[kitchen sink](../examples/kitchen-sink.md) les montre côte à côte.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.1/fr/docs/features/buttons-badges/index.md
