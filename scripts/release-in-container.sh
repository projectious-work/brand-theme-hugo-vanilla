#!/usr/bin/env bash
# Prepare the aibox container and publish a release with scripts/release.sh.
# It installs what a container restart removes (uv, Python, the test browser),
# asks for the GitHub login if it is missing, and works in a clean clone of its
# own. It always publishes main, whatever is checked out next to this script.
#
#   ./scripts/release-in-container.sh vX.Y.Z           # publish
#   ./scripts/release-in-container.sh --check vX.Y.Z   # only prepare and check
#
# RELEASE_WORK_DIR (default /workspace/temp) holds the clone and the tools. It
# must survive a restart of the container.
set -euo pipefail

REPO="projectious-work/brand-theme-hugo-vanilla"
SOURCE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORK_DIR="${RELEASE_WORK_DIR:-/workspace/temp}"
CLONE_DIR="$WORK_DIR/theme-release"
TOOLS_DIR="$WORK_DIR/release-tools"
UV_VERSION="0.13.16"
UV_INSTALLER_SHA256="dfc0f16c69c46a5c94a153d6f77c36705a272dbb98b0ec6ce5dcfc0d6bf3742a"

fail() {
  echo "error: $*" >&2
  exit 1
}

# Install uv and Python into TOOLS_DIR, unless the container has them.
install_tools() {
  export PATH="$TOOLS_DIR/bin:$HOME/.local/bin:$PATH"
  export PLAYWRIGHT_BROWSERS_PATH="$TOOLS_DIR/ms-playwright"
  export UV_PYTHON_INSTALL_DIR="$TOOLS_DIR/python"
  export UV_PYTHON_BIN_DIR="$TOOLS_DIR/bin"

  local tool installer
  for tool in curl gh git go hugo node npm rg; do
    command -v "$tool" >/dev/null || fail "$tool is missing; run this in the aibox container"
  done
  if ! command -v uvx >/dev/null; then
    installer="$(mktemp)"
    curl -sSfL -o "$installer" \
      "https://github.com/astral-sh/uv/releases/download/$UV_VERSION/uv-installer.sh"
    echo "$UV_INSTALLER_SHA256  $installer" | sha256sum -c --quiet
    UV_INSTALL_DIR="$TOOLS_DIR/bin" UV_NO_MODIFY_PATH=1 sh "$installer"
    rm -f "$installer"
  fi
  command -v python3 >/dev/null || uv python install --default
}

# Log in only if no login works. An existing token stays as it is.
check_login() {
  if ! gh api user --silent 2>/dev/null; then
    [[ -z "${GH_TOKEN:-}${GITHUB_TOKEN:-}" ]] ||
      fail "GitHub rejects the token in GH_TOKEN or GITHUB_TOKEN; renew it"
    gh auth login --hostname github.com --git-protocol https
  fi
  [[ "$(gh api "repos/$REPO" --jq .permissions.push)" == "true" ]] ||
    fail "this GitHub login may not write to $REPO"
  gh auth setup-git
}

# Bring the clone to the current main and give it a Git identity.
update_clone() {
  local key value
  [[ -d "$CLONE_DIR/.git" ]] ||
    git clone "https://github.com/$REPO.git" "$CLONE_DIR"
  cd "$CLONE_DIR"
  [[ -z "$(git status --porcelain)" ]] || fail "$CLONE_DIR has local changes"
  git switch main
  git pull --ff-only --tags
  for key in user.name user.email; do
    git config "$key" >/dev/null && continue
    value="$(git -C "$SOURCE_DIR" config "$key" || true)"
    [[ -n "$value" ]] || read -r -p "Git $key for the release tag: " value || true
    [[ -n "$value" ]] || fail "Git needs $key"
    git config "$key" "$value"
  done
}

# Find the mistakes that release.sh would report only after all its checks.
check_version() {
  local version="$1" tagged
  [[ "v$(node -p "require('./package.json').version")" == "$version" ]] ||
    fail "main is not at $version; is the release pull request merged?"
  tagged="$(git rev-parse -q --verify "refs/tags/$version^{commit}" || true)"
  [[ -z "$tagged" || "$tagged" == "$(git rev-parse HEAD)" ]] ||
    fail "$version is already tagged at another commit"
  # The browser tests would silently use a server that shows another state.
  if curl -s -o /dev/null http://127.0.0.1:1312/; then
    fail "port 1312 is in use; stop the Hugo server first"
  fi
}

main() {
  local check=false
  if [[ "${1:-}" == "--check" ]]; then
    check=true
    shift
  fi
  if [[ $# -ne 1 || ! "$1" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "usage: scripts/release-in-container.sh [--check] vX.Y.Z" >&2
    [[ "${1:-}" =~ ^(-h|--help)$ ]] && exit 0
    exit 2
  fi
  mkdir -p "$TOOLS_DIR"
  install_tools
  check_login
  update_clone
  check_version "$1"
  npm ci
  ./node_modules/.bin/playwright install chromium-headless-shell
  if [[ "$check" == true ]]; then
    ./scripts/verify.sh
    echo "Ready to publish $1. Nothing was published."
  else
    ./scripts/release.sh "$1"
  fi
}

main "$@"
