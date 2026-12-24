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

echo "Secrets"
git ls-files -z -- ':!.standards' ':!package-lock.json' ':!*go.sum' \
  ':!.secrets.baseline' |
  xargs -0 uvx -q --from detect-secrets@1.5.0 detect-secrets-hook \
    --baseline .secrets.baseline

echo "Dependencies"
npm audit
uvx -q pip-audit@2.9.0 -r scripts/requirements.txt

echo "Licences"
node scripts/check-licences.mjs
