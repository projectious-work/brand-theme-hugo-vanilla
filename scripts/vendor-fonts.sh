#!/bin/sh
# Check the bundled font files against their pinned hashes. Fetch the missing ones.
# Source Sans 3 and IBM Plex Mono have reserved font names. Only the unchanged files
# of Adobe and IBM may carry them, so do not replace these with subsets.
set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/src/static/fonts"
CDN="https://cdn.jsdelivr.net"
JAKARTA="npm/@fontsource/plus-jakarta-sans@5.3.0/files"
PLEX="npm/@ibm/plex-mono@2.5.0/fonts/complete/woff2"
SOURCE="gh/adobe-fonts/source-sans@3.052R/WOFF2/VF"

# file under src/static/fonts, path on the CDN, SHA-256
fonts() {
  cat <<EOF
plus-jakarta-sans/plus-jakarta-sans-latin-400-normal.woff2 $JAKARTA/plus-jakarta-sans-latin-400-normal.woff2 221a4135d06a4b33abbd535e9a0da4e565d19545ddd9267c4e678a916d54d9b6
plus-jakarta-sans/plus-jakarta-sans-latin-500-normal.woff2 $JAKARTA/plus-jakarta-sans-latin-500-normal.woff2 bad081c8dbc15aed6c5e4cde5461914f7b3bdc295b7a7aed177e4beddb79bffa
plus-jakarta-sans/plus-jakarta-sans-latin-600-normal.woff2 $JAKARTA/plus-jakarta-sans-latin-600-normal.woff2 8872bb5c9111df9bd3162c2394aee6354d782b13408a4dd5bbf65c48207206e6
plus-jakarta-sans/plus-jakarta-sans-latin-700-normal.woff2 $JAKARTA/plus-jakarta-sans-latin-700-normal.woff2 2050755bf475817c96ac7d914c7f07cc3c2d11ff4b3fb4747b8d41de584aad17
plus-jakarta-sans/plus-jakarta-sans-latin-800-normal.woff2 $JAKARTA/plus-jakarta-sans-latin-800-normal.woff2 5f301a8ef9c266c8b596e6793d3cc826daeff9849c5af035f5386439137955ad
source-sans-3/source-sans-3-latin-variable.woff2 $SOURCE/SourceSans3VF-Upright.ttf.woff2 5f16566f7a40d39b339ad26be151fa5a1ab1f0c2574c7a2e619765584a1acbd8
ibm-plex-mono/ibm-plex-mono-latin-400-normal.woff2 $PLEX/IBMPlexMono-Regular.woff2 ba204497f16b6d334cee9d1e963a831b73e3a56e1d6300a8489d18df7214b350
ibm-plex-mono/ibm-plex-mono-latin-400-italic.woff2 $PLEX/IBMPlexMono-Italic.woff2 2024bf2b08027dcd6d09091385756e327744bbe26b782c411381dffc40ffc622
ibm-plex-mono/ibm-plex-mono-latin-500-normal.woff2 $PLEX/IBMPlexMono-Medium.woff2 33faf307fa6031fb4062276d7320a6d632de890cbb347576fd80cfa01077bc25
ibm-plex-mono/ibm-plex-mono-latin-500-italic.woff2 $PLEX/IBMPlexMono-MediumItalic.woff2 782325462f9a9708e02cb0415445cef7c9b5ee74f8910f33bfd1ab405a3402d2
ibm-plex-mono/ibm-plex-mono-latin-600-normal.woff2 $PLEX/IBMPlexMono-SemiBold.woff2 6a825b4824c01cbb401e829e5a066a1818411bcb3538b5a5792c5ca9b82343c3
ibm-plex-mono/ibm-plex-mono-latin-600-italic.woff2 $PLEX/IBMPlexMono-SemiBoldItalic.woff2 67ad8975ad3cea95517f9dfe6d67fb3e4d87ca7bc4b51fa80e797e375c0cbe71
ibm-plex-mono/ibm-plex-mono-latin-700-normal.woff2 $PLEX/IBMPlexMono-Bold.woff2 ea576f38d05cc44cca48c45314984beb8cc1d2b886f58e1dce99f15dc344eb1d
ibm-plex-mono/ibm-plex-mono-latin-700-italic.woff2 $PLEX/IBMPlexMono-BoldItalic.woff2 03e97fe28d44cc2bdf18d77284046bc9019ee626bdab1f06e7ea64837680824b
EOF
}

fonts | while read -r file source _; do
  [ -f "$DEST/$file" ] && continue
  echo "fetch $file"
  mkdir -p "$DEST/${file%/*}"
  curl -fsSL "$CDN/$source" -o "$DEST/$file"
done
fonts | while read -r file _ hash; do echo "$hash  $DEST/$file"; done |
  sha256sum --check --quiet

grep -o 'url("[^"]*")' "$ROOT/src/assets/css/fonts.css" |
  sed 's|url("../fonts/||;s|")||' |
  while read -r file; do
    fonts | grep -q "^$file " || {
      echo "error: $file has no pinned hash" >&2
      exit 1
    }
  done
echo "$(fonts | wc -l | tr -d ' ') font files match their pinned hashes"
