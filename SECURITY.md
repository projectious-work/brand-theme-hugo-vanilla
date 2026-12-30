# Security policy

## Supported versions

Security fixes are applied to the latest published minor release. Older tags remain
available as immutable archives but do not receive routine fixes.

## Reporting a vulnerability

Do not open a public issue. Use GitHub's private vulnerability-reporting feature
for this repository. If that feature is unavailable, contact the maintainers
through the private channel listed on the projectious.work organization profile.

Include the affected version, reproduction steps, impact, required configuration
and any proposed mitigation. Do not include secrets or personal data.

Maintainers will acknowledge a complete report within five business days, assess
severity and scope, and coordinate disclosure after a fix is available. Timelines
may vary with complexity, but reporters will receive progress updates.

## Surfaces and protections

The theme has no server. Its external surface is the page in the reader's browser.
Content, configuration and layouts come from the site's authors, who are trusted. This
includes the text inside shortcodes such as `mermaid` and `steps`, which can hold HTML
even when raw HTML in Markdown is off.

| Surface | Threat (*STRIDE*) | Protection | State |
|---|---|---|---|
| `q` and `section` in the address of the search page | Tampering: script in a prepared link; denial of service: a query that keeps the tab busy | The query is never written as HTML; titles and excerpts are escaped; all terms are marked in one pass; a Content Security Policy without inline scripts on the documentation site | met: `src/assets/js/search.js`, tested in `tests/browser/theme.spec.js` |
| Fragment of the address | Tampering | It is only compared with the headings of the page; a malformed one such as `#%` is ignored | met: tested in `tests/browser/theme.spec.js` |
| Stored settings in the browser | Tampering, denial of service | The page works when storage is blocked or holds invalid values; it restores only `data-` attributes | met: tested in `tests/browser/theme.spec.js` |
| Graphics and data from another host (`url` of a shortcode) | Tampering, elevation of privilege: script in a source | Text and data are escaped; a colour column of a plot cannot name an address; WaveDrom and JSXGraph, which run parts of their source as code, accept no `url`; a D2, Graphviz or Typst drawing with a script, a form, a page setting such as `<meta>` or a `data-` attribute stops the build. Without a policy, a drawing or a Mermaid source can still load an image or a style from another host | met: tested in `tests/active-content.test.mjs` |
| Runtimes from jsDelivr | Tampering, elevation of privilege | Exact versions with integrity hashes, loaded only on pages that need them; sites can host them | met: `scripts/check-cdn.mjs` compares the hashes with the npm packages and looks for known vulnerabilities. A hash does not cover what a file loads itself, such as fonts |
| Feedback endpoint (optional) | Spoofing, repudiation, denial of service | Duties of the operator in `CONTRACT-feedback.md` | out of scope: external service |
| Content of a page | Information disclosure | `private = true` is not access control: the page is published. Search, sitemap, `llms.txt`, RSS, sidebar, command palette and print view leave it out, but its title and address stay where related pages are linked | out of scope: a static site is public |
| Release archive | Tampering | Checksum and bill of materials | partly met: no signature, see `SSC-013` in `standards.toml` |

A site that uses the theme sets its own Content Security Policy.

## Security boundaries

The theme produces a public static site. `private = true`, robots directives and
search-index exclusions are publication controls, not authentication. Never commit
secrets or restricted content.

The optional feedback endpoint is external to the theme and must implement the
controls in `CONTRACT-feedback.md`. CDN dependencies are pinned to exact versions;
deployments requiring full local control should enable self-hosting and mirror the
documented files.
