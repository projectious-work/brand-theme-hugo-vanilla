#!/usr/bin/env bash
# Run Hugo with the tools of node_modules on its PATH: the Tailwind CLI and Dart
# Sass. All other scripts start Hugo through this one.
#
#   ./scripts/hugo.sh version
#
# Hugo 0.170 removed the built-in LibSass, so css.Sass needs the Dart Sass
# executable. A `sass` command in node_modules/.bin is JavaScript without the
# embedded mode that Hugo uses, so the native executable goes in front of it.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODULES_DIR="$ROOT_DIR/node_modules"

command -v hugo >/dev/null 2>&1 || {
  echo "error: Hugo is required" >&2
  exit 1
}
[[ -x "$MODULES_DIR/.bin/tailwindcss" ]] || {
  echo "error: Tailwind dependencies are missing; run npm install" >&2
  exit 1
}

# npm can install more than one platform package, for example for glibc and musl.
# Take the first one that runs here.
SASS_DIR=""
for candidate in "$MODULES_DIR"/sass-embedded-*/dart-sass; do
  if "$candidate/sass" --version >/dev/null 2>&1; then
    SASS_DIR="$candidate"
    break
  fi
done
[[ -n "$SASS_DIR" ]] || {
  echo "error: Dart Sass is missing or does not run here; run npm install" >&2
  exit 1
}

# Hugo would prefer an executable from this variable.
unset DART_SASS_BINARY
export PATH="$SASS_DIR:$MODULES_DIR/.bin:$PATH"
exec hugo "$@"
