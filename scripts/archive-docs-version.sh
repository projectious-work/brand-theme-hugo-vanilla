#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="${1:-}"
DEST_DIR="${2:-}"
SOURCE_DIR="$ROOT_DIR/.deploy/worktrees/docs-$VERSION"
BASE_URL="https://projectious-work.github.io/brand-theme-hugo-vanilla/$VERSION/"
ARCHIVE_CONFIG="$SOURCE_DIR/src/content/hugo.toml,$ROOT_DIR/scripts/docs-versions.toml"

[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || {
  echo "usage: scripts/archive-docs-version.sh vX.Y.Z destination" >&2
  exit 2
}
[[ -n "$DEST_DIR" ]] || {
  echo "usage: scripts/archive-docs-version.sh vX.Y.Z destination" >&2
  exit 2
}
[[ "$DEST_DIR" == /* ]] || DEST_DIR="$ROOT_DIR/$DEST_DIR"
git rev-parse -q --verify "refs/tags/$VERSION" >/dev/null || {
  echo "error: documentation tag $VERSION does not exist" >&2
  exit 1
}

if [[ -e "$SOURCE_DIR/.git" ]]; then
  git worktree remove --force "$SOURCE_DIR"
fi
git worktree add --detach "$SOURCE_DIR" "$VERSION" >/dev/null
cleanup() { git worktree remove --force "$SOURCE_DIR" >/dev/null 2>&1 || true; }
trap cleanup EXIT
ln -s "$ROOT_DIR/node_modules" "$SOURCE_DIR/node_modules"

# In tags up to v0.5.1, a search link with a repeated term crashes the browser tab.
# Publish those archives with the corrected search file; the tags stay unchanged.
if grep -q '<mark>.1</mark>' "$SOURCE_DIR/src/assets/js/search.js"; then
  cp "$ROOT_DIR/src/assets/js/search.js" "$SOURCE_DIR/src/assets/js/search.js"
fi

# Tags up to v0.5.1 hold reduced font files. Those of Source Sans 3 and IBM Plex Mono
# may not carry the reserved font names. Publish the current, unchanged files instead.
rm -rf "$SOURCE_DIR/src/static/fonts"
cp -R "$ROOT_DIR/src/static/fonts" "$SOURCE_DIR/src/static/fonts"
cp "$ROOT_DIR/src/assets/css/fonts.css" "$SOURCE_DIR/src/assets/css/fonts.css"

build_archive() {
  HUGO_PARAMS_VERSION="$VERSION" \
    "$ROOT_DIR/scripts/hugo.sh" \
    --source "$SOURCE_DIR/src/content" \
    --destination "$DEST_DIR" \
    --baseURL "$BASE_URL" \
    --config "$ARCHIVE_CONFIG" \
    --cacheDir "$ROOT_DIR/.deploy/cache/docs-$VERSION" \
    --cleanDestinationDir \
    --gc \
    --minify
}

# Two passes, as in build.sh. The first one prints its output only if it fails.
FIRST_PASS="$(build_archive 2>&1)" || {
  echo "$FIRST_PASS" >&2
  echo "error: the Hugo build of $VERSION failed" >&2
  exit 1
}
build_archive
echo "Built archived documentation $VERSION into $DEST_DIR"
