# AGENTS.md

Instructions for every agent and person working on this repository. Provider files
such as `CLAUDE.md` only point here.

## What this is

A Hugo theme for documentation, release notes and landing pages on the
projectious.work brand system. `src/` is the theme and ships to consumers.
`src/content/` is the example site, published as the theme's documentation at
<https://projectious-work.github.io/brand-theme-hugo-vanilla/>. Release and
deployment tooling stays in `scripts/`, outside `src/`.

Brand values come from [projectious-work/brand](https://github.com/projectious-work/brand),
which is authoritative. Do not invent or change a brand value here.

## Commands

```sh
npm install            # CSS build dependency and Playwright
./scripts/serve.sh     # example site at http://localhost:1312/brand-theme-hugo-vanilla/
./scripts/build.sh     # production build into public/
./scripts/verify.sh    # build, contract and browser checks; run before every PR
```

Hugo extended 0.128 or newer and `ripgrep` are required. D2, Graphviz and Typst
are needed only to regenerate graphics that have no cached SVG.

## Working rules

- Branches, pull requests and releases follow
  [CONTRIBUTING.md](CONTRIBUTING.md). Never push to `main`, never edit `gh-pages` by hand, and
  never use `--no-verify`.
- Record an architecture decision as an ADR in `docs/adrs/`.
- `API.md` lists the public interface. Changing it follows *Semantic Versioning*.
- Keep the English, German and French documentation aligned.
- Hard-wrap Markdown at 80 columns, except tables, URLs, front matter and code.
- Never edit `.devcontainer/Dockerfile`; use `Dockerfile.local`.

## History: processkit archive

This repository used processkit until December 2026. Its records are in
`archive/processkit/`. They are read-only; do not edit or extend them. The last
complete processkit setup is commit `bdaa95387202e41b6910f29708d93258883797f0`,
tag `processkit-final`. See
[ADR 0001](docs/adrs/0001-remove-processkit.md).
