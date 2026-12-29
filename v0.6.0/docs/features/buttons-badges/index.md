# Buttons and badges

> Add linked actions and compact status labels.


## Buttons

{{< button label="Read the documentation" href="/docs/" >}}
{{< button label="Search" href="/search/" variant="secondary" icon="search" >}}

```md
{{</* button label="Read the documentation" href="/docs/" */>}}
{{</* button label="Search" href="/search/" variant="secondary"
     icon="search" */>}}
```

`variant` is `primary` by default or `secondary`. `icon` accepts any available
Tabler icon name.

## Badges

{{< badge "v0.3" >}} {{< badge label="latest" variant="accent" >}}

```md
{{</* badge "v0.3" */>}}
{{</* badge label="latest" variant="accent" */>}}
```

Badges label compact metadata; use a button or ordinary link for an action.

### Tag colours

The brand defines a background and a text colour as one pair. Use a background
only with the text of the same pair. The token follows the colour mode; add
`-light`, `-navy` or `-deep` to its name to pin one appearance.

| Pair | Tokens | Light | Dark navy | Dark deep |
|---|---|---:|---:|---:|
| Neutral | `--tag-bg`, `--tag-text` | 9.75:1 | 8.74:1 | 10.05:1 |
| Accent | `--tag-bg-accent`, `--tag-text-accent` | 8.56:1 | 6.79:1 | 6.79:1 |

All pairs exceed the 4.5:1 that WCAG 2.2 AA requires for text. The
[kitchen sink](../examples/kitchen-sink.md) shows them side by side.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.6.0/docs/features/buttons-badges/index.md
