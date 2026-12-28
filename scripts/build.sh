#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT_DIR/src/content"
DEST_DIR="${1:-$ROOT_DIR/public}"

if [[ "$DEST_DIR" != /* ]]; then
  DEST_DIR="$ROOT_DIR/$DEST_DIR"
fi

[[ -f "$SITE_DIR/hugo.toml" ]] || {
  echo "error: example site not found at $SITE_DIR" >&2
  exit 1
}

node "$ROOT_DIR/scripts/render-graphics.mjs"

build_site() {
  "$ROOT_DIR/scripts/hugo.sh" \
    --source "$SITE_DIR" \
    --destination "$DEST_DIR" \
    --cacheDir "$ROOT_DIR/.deploy/cache" \
    --cleanDestinationDir \
    --gc \
    --minify
}

# The first pass writes Hugo's class inventory for Tailwind. The second pass
# consumes that inventory and produces the complete, reproducible stylesheet.
# Only the second one prints its output, unless the first one fails. Hugo's own
# --quiet would hide the error, too.
FIRST_PASS="$(build_site 2>&1)" || {
  echo "$FIRST_PASS" >&2
  echo "error: the Hugo build failed" >&2
  exit 1
}
build_site

echo "Built example site into $DEST_DIR"
