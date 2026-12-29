#!/usr/bin/env bash
# Serve the example site and rebuild it after each change.
#
#   ./scripts/serve.sh
#
# HUGO_PORT (default 1312) sets the port and HUGO_BIND the address. The default is
# this computer only. In a container it is every address, because a published port
# does not reach the loopback address of the container; compose publishes the port
# only on the host's own loopback address.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT_DIR/src/content"
PORT="${HUGO_PORT:-1312}"
BIND="127.0.0.1"
[[ -e /.dockerenv || -e /run/.containerenv ]] && BIND="0.0.0.0"
BIND="${HUGO_BIND:-$BIND}"

node "$ROOT_DIR/scripts/render-graphics.mjs" --watch &
GRAPHICS_PID=$!
trap 'kill "$GRAPHICS_PID" 2>/dev/null || true' EXIT INT TERM

"$ROOT_DIR/scripts/hugo.sh" server \
  --source "$SITE_DIR" \
  --cacheDir "$ROOT_DIR/.deploy/cache" \
  --bind "$BIND" \
  --port "$PORT" \
  --ignoreCache \
  --disableFastRender \
  --navigateToChanged
