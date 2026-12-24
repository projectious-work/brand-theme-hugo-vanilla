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
5. After the owner approves, squash-merge and delete the branch.

`main` is protected. Do not push directly, bypass hooks, use `--no-verify`, or edit
the generated `gh-pages` branch. Existing user changes in a working tree must be
preserved.

A feature that needs a contract starts with a specification in `spec/<slug>/v1/`,
as `.standards/specification-layout-and-lifecycle.md` describes. A fix does not.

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
   pages. Squash-merge it after the owner approves.
2. From a clean, synchronized `main`, run:

   ```sh
   ./scripts/release.sh vX.Y.Z
   ```

The script verifies deterministic output and browser baselines, packages the theme,
tags the squash commit with an annotated tag, publishes the GitHub release and
deploys that tagged commit to GitHub Pages. `--allow-untagged` is not part of the
normal release process.
