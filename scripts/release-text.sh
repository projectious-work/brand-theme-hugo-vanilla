#!/usr/bin/env bash
# Check the text of a GitHub release and print its title or its description.
# The text is docs/releases/vX.Y.Z.md: the title as heading, then the description
# with the sections of DOC-061.
#
#   ./scripts/release-text.sh title|body vX.Y.Z
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PART="${1:-}"
VERSION="${2:-}"
FILE="$ROOT_DIR/docs/releases/$VERSION.md"

[[ "$PART" =~ ^(title|body)$ && -n "$VERSION" ]] || {
  echo "usage: scripts/release-text.sh title|body vX.Y.Z" >&2
  exit 2
}
[[ -s "$FILE" ]] || {
  echo "error: docs/releases/$VERSION.md is missing" >&2
  exit 1
}
TITLE="$(sed -n '1s/^# //p' "$FILE")"
[[ "$TITLE" == "brand-theme-hugo-vanilla $VERSION — "?* ]] || {
  echo "error: the title must be: # brand-theme-hugo-vanilla $VERSION — <outcome>" >&2
  exit 1
}
for section in "Install or upgrade" "Artifacts and verification" "Contributors"; do
  grep -qx "## $section" "$FILE" || {
    echo "error: docs/releases/$VERSION.md has no section \"$section\"" >&2
    exit 1
  }
done
[[ -n "$(sed -n '2,/^## /p' "$FILE" | grep -v '^## ' | tr -d '[:space:]')" ]] || {
  echo "error: docs/releases/$VERSION.md has no summary" >&2
  exit 1
}

if [[ "$PART" == "title" ]]; then
  echo "$TITLE"
else
  # GitHub shows each line break of a description, so join wrapped lines.
  tail -n +2 "$FILE" | sed '/./,$!d' | awk '
    function flush() { if (text != "") print text; text = "" }
    /^```/ { flush(); code = !code; print; next }
    code || /^$/ || /^[#|]/ { flush(); print; next }
    /^ *([-*]|[0-9]+\.) / { flush(); text = $0; next }
    { sub(/^ +/, ""); text = text == "" ? $0 : text " " $0 }
    END { flush() }
  '
fi
