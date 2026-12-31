# Contributing

Thank you for improving the projectious.work Hugo theme. Contributions should be
small enough to review, documented for users, and verified locally.

## Before opening a change

- Search existing issues and pull requests.
- Open an issue for substantial behavior, API or design changes before investing
  in implementation.
- Do not disclose security vulnerabilities publicly; follow `SECURITY.md`.
- Agree to follow `CODE_OF_CONDUCT.md` in every project space.

## Development setup

```sh
npm install
./scripts/serve-watch.sh start
./scripts/verify.sh
```

The example site is available at
`http://localhost:1312/brand-theme-hugo-vanilla/`. Theme source lives under
`src/`; release and deployment tooling stays outside that directory.

## Branch and pull-request workflow

The repository follows *GitHub Flow* with *Conventional Commits*, as defined in
[`.standards/git-branching-and-releases.md`](.standards/git-branching-and-releases.md).

1. Synchronize `main` and create a short-lived branch named
   `<prefix>/[<issue>-]<slug>`, at most 40 characters after the prefix:
   - `feat/` for a feature;
   - `fix/` for a bug fix;
   - `chore/` for refactoring, documentation, tests, build and dependencies;
   - `spec/` for a specification.
2. Make focused changes. Add or update tests and documentation in the same branch.
3. Run `./scripts/verify.sh` and put the result in the pull request.
4. Open a pull request linked to its issue. Its title becomes the squash commit,
   so it is a Conventional Commit of at most 72 characters whose type matches the
   branch prefix.
5. After the owner approves, squash-merge and delete the branch. An agent may merge
   without asking when all checks pass and the change lies entirely in the classes
   of `approval.pre_approved` in `standards.toml` (`GIT-053` to `GIT-057`,
   `GIT-079`). It records the class and the check results in the pull request.
   Releases and changes of these settings always need the owner.

`main` is protected. Do not push directly, bypass hooks, use `--no-verify`, or edit
the generated `gh-pages` branch. Existing user changes in a working tree must be
preserved.

A feature that needs a contract starts with a specification in `docs/specs/<slug>/v1/`,
as `.standards/specification-layout-and-lifecycle.md` describes. A fix does not.

## Verification

`./scripts/verify.sh` is the only gate. It runs these checks:

| Check | Tool | Alone |
|---|---|---|
| Company standards and `standards.toml` | `standards.py` | `python3 .standards/standards.py check` |
| Tokens against the brand export | `check-brand-tokens.mjs` | `node scripts/check-brand-tokens.mjs` |
| JavaScript lint and static security analysis | ESLint | `node scripts/lint.mjs` |
| Shell format and lint | shfmt, ShellCheck | see `scripts/verify.sh` |
| Secrets, vulnerabilities, licences, CDN hashes | detect-secrets, npm audit, pip-audit, `check-cdn.mjs` | `./scripts/security-scan.sh` |
| Builds, version archives, output contract | Hugo, ripgrep | `./scripts/build.sh` |
| Behaviour, accessibility and visual baselines | Playwright | `npm run test:browser` |

Each check prints how many items it covered and fails when there were none.

The browser tests load the pinned runtimes from jsDelivr, so they need the network.

### Security test plan

An open finding of severity medium or above blocks a release, unless the owner
accepts it as an exception.

| Class | Method | Tool | Gate |
|---|---|---|---|
| Output encoding, cross-site scripting | Rules against code built from strings; Hugo escapes templates; a Content Security Policy without inline scripts | ESLint, Playwright, `tests/active-content.test.mjs` | every pull request |
| Headers | Policy in a `meta` element, because GitHub Pages sets no headers | Playwright | every pull request |
| Secrets | Scan of all tracked files | detect-secrets | every pull request |
| Dependencies and licences | Advisory and licence scan | npm audit, pip-audit, `check-cdn.mjs`, `check-licences.mjs` | every pull request |

A penetration test belongs to the preparation of each release, because the pages
take input from the address bar and from other hosts. [SECURITY.md](SECURITY.md)
lists these surfaces. A person or an agent with a fresh context, who did not write
the change, runs it as `.standards/security-testing.md` describes (`SCT-022` to
`SCT-025`): all surfaces before a major release and at least every 12 months,
otherwise the surfaces that changed. The release pull request records the tested
commit, the surfaces and the findings.

These classes do not apply:

- Request forgery, authorization, tokens, request limits and error exposure of a
  service: the theme has no server. `CONTRACT-feedback.md` names the duties of a
  service that receives feedback.
- Cross-site request forgery and open redirects: the site is static and has no
  session.
- Injection into commands and queries, and parsers of untrusted input: the scripts
  read only files of this repository.
- Cryptography: none is used, apart from integrity hashes.
- Containers: `.devcontainer/` is a development environment and is not published.
- Agent tool abuse: the theme exposes no tools.

## Dependencies

- Look a new package up in its registry before you install it: exact name,
  publisher, source repository, age and use. Put the result in the pull request.
- A new version waits 7 days. `.npmrc` enforces this with npm 11.10 or newer, and
  the scripts pass the same limit to `uv`. For `go.mod`, `scripts/requirements.txt`
  and `src/data/cdn.yaml`, check the release date by hand and name it in the pull
  request. After a change of `src/data/cdn.yaml`, run
  `node scripts/check-cdn.mjs --write`.
- A version that fixes a known vulnerability does not wait. Name the advisory.

## Visual changes

Playwright failures produce actual, expected and diff images under `.deploy/`.
Inspect them before running:

```sh
npx playwright test --update-snapshots
```

Commit a new baseline only when the visual change is intentional and reviewed at
desktop and mobile widths.

## Documentation and translations

Use plain, professional English and define unfamiliar terms. Keep English, German
and French page topology aligned. New reader-facing behavior needs configuration,
authoring and maintenance guidance where applicable.

Hard-wrap prose at 80 columns, except tables, URLs and code blocks.

## Local release chain

This repository intentionally has no GitHub Actions or workflow files. A release
has two steps:

1. Create `release/vX.Y.Z` from `main`. It holds one commit,
   `chore(release): vX.Y.Z`, with the changelog, version metadata and release
   pages. It also holds `docs/releases/vX.Y.Z.md`, the title and description of the
   GitHub release with the sections of `DOC-061` in
   `.standards/open-source-documentation-strategy.md`. Put this text and the result
   of the penetration test into the pull request, so that the approval covers both.
   Squash-merge it after the owner approves.
2. From a clean, synchronized `main`, run:

   ```sh
   ./scripts/release.sh vX.Y.Z
   ```

   In the aibox container, run `./scripts/release-in-container.sh vX.Y.Z` instead.
   It installs what a container restart removes, checks the GitHub login, and runs
   `release.sh` in a clean clone of `main` below `/workspace/temp`. With `--check`
   it runs all checks and publishes nothing.

The script stops when the release text is missing or incomplete. It verifies
deterministic output and browser baselines, packages the theme with its software
bill of materials, tags the squash commit with an annotated tag, publishes the
GitHub release with the approved text and deploys that tagged commit to GitHub
Pages.
After publication, compare the release page with the approved text.
`--allow-untagged` is not part of the normal release process.
