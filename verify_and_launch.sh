#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

if command -v pnpm >/dev/null 2>&1; then
  PNPM="pnpm"
elif [ -x "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pnpm" ]; then
  PNPM="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pnpm"
else
  echo "pnpm is required. Install pnpm, then rerun this script."
  exit 1
fi

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example. Demo Mode is active because provider keys are empty."
fi

echo "Using package manager: $PNPM"
"$PNPM" install
"$PNPM" validate:env
"$PNPM" fixtures:validate
"$PNPM" format:check
"$PNPM" lint
"$PNPM" typecheck
"$PNPM" test
"$PNPM" build

echo "Launching app at http://127.0.0.1:3000"
"$PNPM" dev --hostname 127.0.0.1
