#!/usr/bin/env bash
# Delete the packages attached to the GitHub releases v0.3.0 to v0.5.1. They
# contain reduced copies of fonts with reserved names. The releases, their texts
# and the Git tags stay. The script lists the files and asks before it deletes.
#
#   ./scripts/delete-old-packages.sh
set -euo pipefail

REPO="projectious-work/brand-theme-hugo-vanilla"
REPLACEMENT="v0.6.0"
VERSIONS=(v0.3.0 v0.3.1 v0.3.2 v0.3.3 v0.3.4 v0.3.5 v0.3.6 v0.4.0 v0.4.1 v0.5.0 v0.5.1)

# Print "<asset id> <file name>" for each package of the release $1.
list_assets() {
  gh api "repos/$REPO/releases/tags/$1" --jq '.assets[] | "\(.id) \(.name)"'
}

if [[ $# -gt 0 ]]; then
  echo "usage: scripts/delete-old-packages.sh" >&2
  [[ "$1" =~ ^(-h|--help)$ ]] && exit 0
  exit 2
fi

replacement="$(list_assets "$REPLACEMENT")" || {
  echo "error: $REPLACEMENT is not published yet; nothing was deleted" >&2
  exit 1
}
[[ -n "$replacement" ]] || {
  echo "error: $REPLACEMENT has no packages; nothing was deleted" >&2
  exit 1
}

ASSETS=()
for version in "${VERSIONS[@]}"; do
  found="$(list_assets "$version")"
  [[ -z "$found" ]] || mapfile -t -O "${#ASSETS[@]}" ASSETS <<<"$found"
done
[[ "${#ASSETS[@]}" -gt 0 ]] || {
  echo "No old packages left"
  exit 0
}

printf '%s\n' "${ASSETS[@]#* }"
read -r -p "Delete these ${#ASSETS[@]} files for good? Type \"delete\": " answer
[[ "$answer" == "delete" ]] || {
  echo "Nothing was deleted"
  exit 1
}
for asset in "${ASSETS[@]}"; do
  gh api -X DELETE "repos/$REPO/releases/assets/${asset%% *}" --silent
  echo "deleted ${asset#* }"
done
