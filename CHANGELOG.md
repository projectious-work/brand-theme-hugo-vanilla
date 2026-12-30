# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

### Fixed

- Page numbers of long lists and long names in inline code wrap on narrow screens.
  Before, they made the whole page scroll sideways.
- Page titles are smaller below 390 px, and long words in headings wrap. The links to
  the previous and next page stand below each other when they do not fit. The pages of
  the example site no longer scroll sideways at 320 px.

## [v0.7.0] — 2026-12-30

### Changed

- A page with `private = true` is no longer in `llms.txt`, RSS feeds and the print view
  of its section. Before, only search, sitemap, sidebar and command palette left it
  out. The page is still published. In `llms.txt`, the public pages of a private
  section are listed under "Optional".
- The sitemap leaves out pages whose `private` is not a boolean, such as `yes`.

### Fixed

- A `plot` draws data with numbers, booleans or empty values from JSON, YAML and
  TOML. Before, it stayed empty, and so did all later plots of the page.
- A long text in a colour column of a plot no longer blocks the browser tab.

## [v0.6.1] — 2026-12-29

### Changed

- A plot with a numeric colour column, such as a heat map, uses one blue scale of the
  brand from low to high instead of orange to grey.

### Fixed

- `&` in the address of a Markdown link, and of an image whose address starts with
  `/`, is escaped once. Before, the server received `&amp;`.
- `scripts/serve.sh` listens on this computer only, except in a container.
- The release archive holds only committed files.
- The documentation says that a page with `private = true` stays in `llms.txt`, RSS and
  the print view.

### Security

- The build stops when a D2, Graphviz or Typst drawing contains a form, a page setting
  such as `<meta>` or `<base>`, or a `data-` attribute. A D2 source from another host
  could redirect the page or run code.
- WaveDrom no longer takes an element of a drawing for its own source.
- A colour column of a plot can no longer make the browser contact an address.
- Files from jsDelivr have integrity hashes. A site that pins another version in its
  own `data/cdn.yaml` loads it without a hash.
- The theme ships the style sheet of pseudocode.js, which no longer loads another KaTeX
  from cdnjs.cloudflare.com.
- `scripts/check-cdn.mjs` looks for known vulnerabilities in the browser libraries.

## [v0.6.0] — 2026-12-29

### Added

- `--color-text-link` and `--color-text-accent` from the brand, also with `-light`,
  `-navy` and `-deep`. High contrast mode has its own values for both.
- `--chart-1`, `--chart-2` and `--chart-3` for the three series of a chart.
- `--border-strong`, `--chart-*` and `--shadow-*` also with `-light`, `-navy` and
  `-deep`.

### Changed

- The theme implements brand v4.3.0. In navy and deep, secondary and muted text is
  `#acbac6`, and the status texts are lighter: success `#7ec89d`, warning `#eeab57`,
  danger `#fba0a0`, info `#93bfe4`. All clear 4.5:1 on every elevation surface.
- Links and accent text use the two new tokens. They are lighter in navy and deep.
  In light, the hover colour of links is `#c04424` instead of `#cc4528`.
- The Tailwind utility `text-accent` resolves to `--color-text-accent`, because the
  identity accent is not a text colour. `bg-accent` and `border-accent` stay.
- `--border-strong` is `#7490b2` in light and `#627a92` in navy and deep. It reaches
  3:1 on the page and on a card. The filters of data tables, the links of a
  pagination and the copy button of light code blocks use it too.
- Charts use the chart series. A `chart` has one colour, `--chart-1`, instead of
  orange or alternating bars. A `plot` with a grouping column takes the three series
  in order.
- Plus Jakarta Sans and Source Sans 3 are one variable file each. The files with
  fixed weights are gone.

### Removed

- The shortcodes `wavedrom` and `jsxgraph` no longer accept `url`, because both
  libraries run parts of their source as code. The build stops with an error.
  Download the file, check it, and use it with `src`.

### Fixed

- All fonts are the unchanged files of their publishers instead of Latin subsets. A
  subset may not carry the reserved names of Source Sans 3 and IBM Plex Mono. The
  files are larger: Source Sans 3 has 170 KB, Plus Jakarta Sans 61 KB, and each file
  of IBM Plex Mono about 50 KB.
- A page set to light on a system in dark mode has light menus, dialogs and shadows.
  Before, they kept the dark surfaces.
- The points of line and dot charts are no longer filled black in navy and deep.
- `scripts/vendor-fonts.sh` pins every font file by version and hash.
- The documentation archives of v0.3.1 to v0.5.1 are published with the unchanged
  font files, too. Their tags stay as they are.
- The label of a primary button that is a link stays white on hover in dark.
- The declared minimum is Hugo 0.158.0 instead of 0.128.0. The templates use
  `.Language.Locale` and do not build with older versions.
- The `.sha256` file of a release names the archive without a path, so
  `sha256sum -c` finds it.

### Security

- A link to the search page with a repeated term no longer crashes the browser tab.
  The documentation archives of older versions get the corrected search file too.
- A WaveDrom source can no longer leave its script element, and a faulty JSXGraph
  source no longer stops the other graphics of the page.
- The build stops when a D2, Graphviz or Typst drawing contains a script, an event
  handler, a `javascript:` link or an embedded page.
- Markdown links with `javascript:`, `vbscript:` or `data:` are blocked.
- A malformed address fragment or stored setting no longer stops the page scripts,
  and a stored setting cannot set an event handler.

## [v0.5.1] — 2026-12-28

### Changed

- The theme no longer asks for Hugo Extended. A site needs Dart Sass only for its
  own SCSS.

### Fixed

- The documentation site and its version archives build with Hugo 0.170 and newer,
  which no longer contain LibSass. Its SCSS is compiled with Dart Sass, which
  `npm install` provides.
- `scripts/build.sh` and `scripts/archive-docs-version.sh` show the error of a
  failed Hugo build. They stopped without a message.
- `scripts/deploy.sh` pushes a deployment that an earlier run committed but could
  not push. It reported success without a push.
- The licence files of Source Sans 3 and IBM Plex Mono carry the copyright notices
  of Adobe and IBM with their reserved font names. The first one named Google.

## [v0.5.0] — 2026-12-25

### Added

- Implemented the projectious.work brand v4.0.0: tag pairs, pinned `-light`,
  `-navy` and `-deep` token names, and the remaining typography, syntax and
  terminal roles. `scripts/check-brand-tokens.mjs` compares the theme with the
  brand export.
- Added a kitchen sink page in English, German and French. It shows every
  component on one page and all three appearances side by side.
- Added a Content Security Policy to the documentation site. The theme no longer
  has inline scripts, so other sites can use one too.
- Added linting, a security scan and a licence check to `scripts/verify.sh`, and
  a software bill of materials to the release archive.

### Changed

- Navy is now the dark appearance without JavaScript. `darkSurface = "deep"`
  selects the darker one.
- The default focus ring has the brand's colour and shape in every mode.
- Adopted the projectious.work company standards v4.2.0. `standards.toml`
  declares the profiles and the open exceptions.
- Updated nbconvert to 7.18.0 and mistune to 3.4.0, which fixes known
  vulnerabilities in the optional notebook conversion.

### Fixed

- Images and recordings on German and French pages pointed to missing files.
- The command palette did not work on pages with a terminal recording.
- Terminal recordings had a black background instead of the brand palette.
- Molecules, algorithm rules and JSXGraph labels were hard to see in dark mode.
- Timing diagrams were wider than a narrow screen.

## [v0.4.1] — 2026-12-24

### Changed

- Removed processkit from the repository. Its records are archived in
  `archive/processkit/`. The theme itself is unaffected ([#78]).
- Adopted the projectious.work company standards v2.3.0: *GitHub Flow* branches,
  the specification layout and declared application profiles ([#76], [#77],
  [#78]).

### Fixed

- Made every `menus.main` entry reachable below 1024px: all pages with a main
  menu now show the menu button, and the drawer lists the main menu first, on
  pages with and without a sidebar ([#79]).
- Kept every header control on screen down to 320px: labels become icons and the
  repository link moves into the drawer ([#79]).
- Opened the drawer below the header while an announcement is visible, so it no
  longer covers the button that closes it ([#79]).
- Drew the strong focus ring as the brand defines it: a 2px `midnight-9`
  (light) or `midnight-12` (dark) outline at 2px offset instead of a 3px accent
  outline ([#80]).
- Raised the light accent tag from 4.10:1 to 8.54:1 by moving its text to
  `orange-12`, matching the brand
  ([brand#15](https://github.com/projectious-work/brand/issues/15)).

## [v0.4.0] — 2026-08-26

### Added

- Added build-integrated D2, Graphviz and Typst/CeTZ graphics plus browser
  renderers for Observable Plot, JSXGraph, WaveDrom, SMILES and pseudocode.js,
  with inline, local-file and approved-URL authoring paths ([#70], [#72]).
- Added searchable, sortable and filterable data tables with alignment and
  type-aware formatting, alongside file- and URL-backed badges and card lists
  ([#70]).
- Added network-topology, provider-style infrastructure and Typst package
  galleries with complete rendered and source examples ([#70], [#72]).
- Added a structured Installation guide covering the theme, its prerequisites,
  optional graphics tools, offline operation and verification ([#70]).
- Added a complete configurable logo suite with light, dark and monochrome
  variants plus refreshed browser and touch icons ([#73]).

### Changed

- Inlined generated graphics in the page: D2 and Graphviz retain selectable SVG
  text, while the documentation now explicitly identifies Typst's outlined
  glyph behavior ([#70], [#72]).
- Expanded the diagrams, images and data-driven component documentation with
  complete source, data and rendered examples ([#70], [#72]).

### Removed

- Removed the application-shell partial and feature documentation so embedded
  components do not duplicate a consuming site's page chrome ([#70]).

### Fixed

- Fixed file-backed JSXGraph source decoding and restored the missing plotted
  lines; exposed the underlying JSXGraph, WaveDrom, SMILES and pseudocode source
  alongside every rendering ([#72]).
- Right-aligned data-card actions and improved spacing between rendered examples
  and their source listings ([#70]).

## [v0.3.6] — 2026-08-22

### Added

- Added configurable wordmark, light/dark mark, favicon, and Apple touch icon
  parameters with backward-compatible projectious.work defaults ([#62]).
- Added a reusable timeline partial for page collections and structured roadmap
  or phase data ([#58]).
- Added a public data-driven asciinema partial with controls, fit, and explicit
  palette options, shared by the existing shortcode ([#58]).

### Fixed

- Reset the logo accent when explicit light mode overrides a dark operating
  system preference, with regression coverage for both header brand tokens
  ([#62]).

## [v0.3.5] — 2026-08-21

### Changed

- Updated the local development baseline to aibox 0.34.1 and processkit
  0.28.8, including reproducible dependency lockfiles and reconciled runtime
  state.

### Fixed

- Replaced the unreadable brown-and-dark text selection in deep-dark and
  navy-dark modes with a high-contrast navy-and-light pairing ([#59]).
- Made the sticky header fully opaque so scrolling content no longer appears
  underneath navigation controls ([#59]).

## [v0.3.4] — 2026-08-18

### Added

- Added stable public badge, structured card-list, data-table, and configurable
  application-shell partials for data-driven consumer layouts ([#51], [#52]).
- Added section-owned primary navigation, an independent version-menu label,
  and frontmatter-driven changelog badges ([#51]).

### Changed

- Documented the Hugo 0.165+ Tailwind executable allowlist in Getting Started,
  the complete configuration reference, and the executable example ([#51],
  [#52]).
- Made the header wordmark collapse automatically on compact mobile widths.

### Fixed

- Corrected pk-doctor supply-chain inventory so dependency-free Go modules and
  workspace input snapshots do not produce false missing-lockfile errors.
- Reconciled runtime migrations and canonicalized historical migration storage.

## [v0.3.3] — 2026-08-17

### Added

- Added theme-native full-page administration, dashboard, settings, pricing,
  run-state, article and change-log examples.
- Added complete, localized Feature guides for every public content shortcode,
  including rendered, copyable image, recording, notebook and structured-step
  examples.
- Added configurable persistent sidebar expansion with an accessible compact
  expand-all/collapse-all control.

### Changed

- Consolidated the standalone Shortcodes reference into the authoritative
  Features section in English, German and French.
- Replaced the demonstration Blog with a chronological, localized Change log
  backed by release-note content and appropriate structured-data semantics.
- Published selected operational examples as full-screen application shells
  with their own navigation and a return-to-examples bar.

### Fixed

- Preserved current-page navigation when switching between current and archived
  documentation versions, and synchronized every version menu from one shared
  release configuration.
- Corrected localized legacy redirects so Hugo does not duplicate language
  prefixes.

## [v0.3.2] — 2026-08-16

### Added

- Added public `hooks/styles-end.html` and `hooks/scripts-end.html` partials so
  consuming sites can append Hugo-piped, fingerprinted and SRI-tagged CSS and
  JavaScript without replacing the theme's internal asset pipelines
  ([#35](https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/35)).

## [v0.3.1] — 2026-08-16

### Added

- Added complete English, German and French documentation for installation,
  configuration, content and template authoring, features, maintenance,
  dependencies and the public theme API.
- Added generated feature cards, dedicated Mermaid, mathematics, terminal,
  notebook and code-block guides, and a local font restoration/validation
  script.

### Changed

- Integrated the v5–v8 upstream theme corrections and the revised
  projectious.work design system, including complete syntax roles, branded
  terminal palettes, shared alignment rails and adaptive technical panels.
- Reorganized configuration and feature documentation, with Feature pages
  sorted alphabetically in each language.
- Updated the development-container configuration to aibox 0.32.3 and removed
  the completed upstream design-system audit.

### Fixed

- Restored reliable Mermaid rendering and readable responsive sizing without
  regressing host preview or browser-cache behaviour.
- Fixed sidebar and table-of-contents state, fragments under base paths,
  generated menu visibility, token swatches, strong focus rings, print colours,
  list and file-tree markers, code selection, font faces and light/dark syntax.
- Preserved queries and fragments through Hugo-idiomatic URL resolution and
  prevented duplicate language or project base paths in generated navigation.

## [v0.3.0] — 2026-08-15

### Added

- Added an announcement bar, command palette, version banner, back-to-top
  control, mobile table of contents, sidebar filtering, image lightbox, styled
  RSS feeds, and `/llms.txt` output.
- Added heading-level, section-filtered search and completed the German example
  documentation.
- Added whole-section print output with running headers and folios, Jupyter
  notebook conversion, multilingual edit links, version-path probing, custom
  robots and sitemap output, hreflang metadata, and rate-limited feedback.
- Added local-only deterministic build, browser verification, release archive,
  publication, GitHub Pages deployment, and persistent watch-server scripts.

### Changed

- Replaced the v0.2 implementation with the redesigned projectious.work v3/v4
  Hugo theme, including scalable component typography and adaptive light/dark
  code panels.
- Pinned KaTeX 0.18.4, Mermaid 11.16.1, and asciinema-player 3.17.0 to exact
  jsDelivr URLs and removed their local runtime bundles.
- Expanded the shortcode gallery and replaced demonstration blog posts with
  release notes.

### Fixed

- Corrected recursive search-heading extraction, SVG-safe image metadata,
  Markdown output registration, code-block wrapping, and command-palette JSON
  serialization.
- Corrected malformed and improperly paired shortcodes, escaped dynamic card
  markup, mobile-sidebar detection, and project-base-path URL resolution.
- Corrected the landing-page eyebrow, accessibility scaling, search alignment,
  documentation cards, code colours, file-tree layout, page metadata alignment,
  pagination spacing, inline math rendering, and taxonomy links.

## [v0.2.4] — 2026-08-13

### Fixed

- Stopped the `terminal` shortcode escaping its own markup when nested inside
  `app` or `panel`, which rendered raw `<div><span>` source on the dashboard
  example.
- Kept inline shortcodes (`status`, `badge`, `tag`, `button`) inside their
  Markdown table cell; stray newlines were splitting a three-row table into
  nine rows with every status pill orphaned.
- Rescoped foreground tokens on mode-fixed dark surfaces, so components
  nested in the hero or a dark panel no longer inherit light-mode text
  colours (the hero's ghost button measured 2.28:1, dark-panel step text
  3.01:1).
- Collapsed the `grid` shortcode to a single column on mobile. It writes
  `--columns` inline, which no stylesheet rule can outrank, so the landing
  page rendered three ~54px cards at 375px with every title clipped.
- Prevented 48px display type from being silently clipped at 375px, where
  "projectious.work" has no break opportunity.
- Removed the closed mobile navigation drawer from the tab order; seven
  controls were focusable while invisible.
- Made horizontally scrolling code blocks reachable by keyboard (WCAG 2.1.1).
- Restored AA contrast on accent tags, which measured 4.10:1 in light mode
  against the neutral tag's 9.75:1. Tracked upstream as
  [projectious-work/brand#15](https://github.com/projectious-work/brand/issues/15).

### Changed

- Re-enabled the `color-contrast` rule in the browser accessibility suite.
  Only the logotype is excluded, which the brand system declares as a
  deliberate WCAG 1.4.3 exemption; it was previously disabled wholesale.
- Added six browser regression tests covering the shortcode, dark-surface,
  responsive-grid, scroll-region, and drawer defects above.

## [v0.2.3] — 2026-08-13

### Changed

- Replaced the custom client-side search scorer with locally bundled
  FlexSearch `0.8.143`, including partial and multi-word document ranking,
  suggestions, normalization, and caching without a CDN dependency.
- Made persistent prose-link underlines opt-in, matching the brand system's
  standard presentation while retaining explicit accessibility controls.

## [v0.2.2] — 2026-08-13

### Changed

- Restored brand-scale typography for navigation, cards, buttons, search,
  documentation content, and the landing-page hero.
- Replaced the header's GitHub text item with an icon control in the intended
  control order.
- Expanded client-side search to full page content and added prefix matching
  without introducing another runtime dependency.

### Fixed

- Corrected the project-scoped GitHub Pages destination of the brand lockup.
- Corrected lockup alignment and removed underlines from navigation chrome
  while retaining accessible underlines for prose links.

## [v0.2.1] — 2026-08-13

### Fixed

- Corrected module-data access in the generated contract reference,
  `llms.txt`, and `llms-full.txt`, and added a release check that rejects
  unresolved template values.

## [v0.2.0] — 2026-08-13

### Changed

- Renamed the public Hugo Module and installation identity from
  `hugo-theme-projectious` to `brand-theme-hugo-vanilla`. Consumers must update
  the module path in `go.mod` and `hugo.toml`; the repository and GitHub Pages
  URLs remain unchanged.
- Adopted the simple branching and release lifecycle with `main` as the stable
  integration branch and `gh-pages` reserved for generated output.

## [v0.1.0] — 2026-08-12

### Added

- Hugo layouts for documentation, blog articles, changelogs, landing pages,
  search, multilingual content, and responsive navigation.
- Shortcodes for application shells, badges, buttons, callouts, cards, fields,
  grids, metrics, panels, quotes, states, statistics, steps, tags, and terminal
  output.
- A content-first example site documenting installation, configuration,
  Markdown authoring, template overrides, and every shortcode.
- Hugo-native examples for dashboard, administration, settings, pricing,
  interface states, accessibility, mobile workflows, email content, and the
  component kitchen sink.

### Changed

- Aligned page, surface, border, link, card, accent, typography, focus, and
  responsive behavior with the projectious.work design system v2.1.1.
- Updated the example site from consulting copy to theme documentation.

### Fixed

- Corrected explicit light-mode behavior when the operating system prefers
  dark mode.
- Corrected the `projectious.work` lockup and added a keyboard skip link.

[v0.1.0]: https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.1.0
[v0.2.0]: https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.2.0
[v0.2.1]: https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.2.1
[v0.2.2]: https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.2.2
[v0.2.3]: https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.2.3
[v0.2.4]: https://github.com/projectious-work/brand-theme-hugo-vanilla/releases/tag/v0.2.4
[v0.3.1]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.0...v0.3.1
[v0.3.2]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.1...v0.3.2
[v0.3.3]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.2...v0.3.3
[v0.3.4]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.3...v0.3.4
[v0.3.5]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.4...v0.3.5
[v0.3.6]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.5...v0.3.6
[v0.4.0]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.3.6...v0.4.0
[v0.4.1]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.4.0...v0.4.1
[v0.5.0]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.4.1...v0.5.0
[v0.5.1]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.5.0...v0.5.1
[v0.6.0]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.5.1...v0.6.0
[#51]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/51
[#52]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/52
[#59]: https://github.com/projectious-work/brand-theme-hugo-vanilla/pull/59
[#58]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/58
[#62]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/62
[#70]: https://github.com/projectious-work/brand-theme-hugo-vanilla/pull/70
[#72]: https://github.com/projectious-work/brand-theme-hugo-vanilla/pull/72
[#73]: https://github.com/projectious-work/brand-theme-hugo-vanilla/pull/73
[#76]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/76
[#77]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/77
[#78]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/78
[#79]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/79
[#80]: https://github.com/projectious-work/brand-theme-hugo-vanilla/issues/80
[v0.3.0]: https://github.com/projectious-work/brand-theme-hugo-vanilla/compare/v0.2.4...v0.3.0
