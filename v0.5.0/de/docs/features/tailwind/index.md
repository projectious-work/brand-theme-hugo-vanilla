# Tailwind und Design-Tokens

> Tailwind-Integration und projectious.work Design-Tokens verwenden.


Markdown-Autoren benötigen Tailwind nicht. Template-Entwickler können die in
`assets/css/theme-layer.css` definierten Klassen verwenden: `font-display`,
`font-sans`, `font-mono`, `bg-page`, `bg-surface`, `bg-subtle`, `bg-terminal`,
`text-hi`, `text-lo`, `text-accent`, `border-default` und `border-accent`.
`build.buildStats.enable = true` muss aktiviert sein. Alle CSS-Variablen stehen in
`assets/css/brand-tokens.css`; Grundlage ist das
[projectious.work Brand-Design-System](https://github.com/projectious-work/brand)
v4.0.0. `scripts/check-brand-tokens.mjs` vergleicht jedes Token mit dem Export der
Marke. Das App-Designsystem der Marke gilt für Anwendungen und ist nicht Teil
dieses Themes.

Dunkel hat zwei Flächen: Navy ist der Standard, `data-surface="deep"` an `<html>`
wählt die tiefere. Namen mit `-light`, `-navy` oder `-deep` am Ende, etwa
`--color-bg-navy` oder `--tag-text-deep`, zeigen eine Darstellung unabhängig vom
Farbmodus.


---
Quelle: https://projectious-work.github.io/brand-theme-hugo-vanilla/v0.5.0/de/docs/features/tailwind/index.md
