#!/usr/bin/env bash
# Scan for secrets, known vulnerabilities, and licences that are not allowed.
# The scans need uv, npm and the network.
#
#   ./scripts/security-scan.sh
#
# A new secret finding that is a false positive goes into .secrets.baseline:
#   uvx detect-secrets@1.5.0 scan --baseline .secrets.baseline
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

# Python tools resolve only packages that are at least 7 days old (SSC-031).
UV_EXCLUDE_NEWER="$(python3 -c 'from datetime import datetime, timedelta, timezone
print((datetime.now(timezone.utc) - timedelta(days=7)).strftime("%Y-%m-%dT00:00:00Z"))')"
export UV_EXCLUDE_NEWER

echo "Secrets"
# check-cdn.mjs compares every byte of cdnIntegrity.yaml, a list of hashes.
tracked_files() {
  git ls-files -z -- ':!.standards' ':!package-lock.json' ':!*go.sum' \
    ':!.secrets.baseline' ':!src/data/cdnIntegrity.yaml'
}
FILES="$(tracked_files | tr -cd '\0' | wc -c)"
[[ "$FILES" -gt 0 ]] || {
  echo "error: no files to scan for secrets" >&2
  exit 1
}
tracked_files |
  xargs -0 uvx -q --from detect-secrets@1.5.0 detect-secrets-hook \
    --baseline .secrets.baseline
echo "$((FILES)) files scanned"

echo "Dependencies"
npm audit
uvx -q pip-audit@2.9.0 -r scripts/requirements.txt
echo "$(grep -c '==' scripts/requirements.txt) Python pins checked"
node scripts/check-cdn.mjs

echo "Licences"
node scripts/check-licences.mjs
