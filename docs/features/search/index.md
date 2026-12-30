# Search

> How the generated search index, header search and command palette work.


Search is local and requires no hosted service. Hugo writes `/index.json`; the
browser loads the bundled FlexSearch runtime only on pages where search is enabled.
Each page contributes its title, description, breadcrumb, tags, content and H2/H3
headings, so a heading result links directly to its anchor.

## Reader experience

- Type in the header field or press `/` to focus it.
- Press `Ctrl`/`Cmd`+`K` for the command palette.
- Filter the dedicated search page by top-level section.
- Use arrow keys and Enter to select a result.

## Configuration

Copy the `SearchIndex` output format and add it to `outputs.home`, as shown in
[Configuration](../configuration/site-wide.md#output-formats). Create `content/search.md`
with `layout = "search"`. Set `params.search = false` to remove the header field,
index and search page integration.

Set `private = true` on a page to omit it from search, the sitemap, `llms.txt`, RSS
feeds, the sidebar, the command palette and the print view of its section. The setting
covers this page only; for a whole section, use Hugo's `cascade`. The sidebar also
hides the pages below a private section.

The page is still published. Its title and address stay in places that name or link
related pages, for example the overview of its section and that page's Markdown copy,
tag pages, the previous and next links, breadcrumbs in search results, the section
filter of the search page and links between translations. This is publication control,
not access control: do not put secrets in a static site.


---
Source: https://projectious-work.github.io/brand-theme-hugo-vanilla/docs/features/search/index.md
