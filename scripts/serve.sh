#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT_DIR/src/content"
PORT="${HUGO_PORT:-1312}"

node "$ROOT_DIR/scripts/render-graphics.mjs" --watch &
GRAPHICS_PID=$!
trap 'kill "$GRAPHICS_PID" 2>/dev/null || true' EXIT INT TERM

"$ROOT_DIR/scripts/hugo.sh" server \
  --source "$SITE_DIR" \
  --cacheDir "$ROOT_DIR/.deploy/cache" \
  --bind 0.0.0.0 \
  --port "$PORT" \
  --ignoreCache \
  --disableFastRender \
  --navigateToChanged
