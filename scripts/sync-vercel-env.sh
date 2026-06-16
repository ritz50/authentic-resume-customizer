#!/usr/bin/env bash
# Sync production env vars from .env.local to linked Vercel project.
# Usage: ./scripts/sync-vercel-env.sh
# Prerequisite: vercel link (project must be linked), .env.local present

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="${ROOT}/.env.local"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Missing .env.local — copy from .env.example and fill in values."
  exit 1
fi

if [[ ! -f "${ROOT}/.vercel/project.json" ]]; then
  echo "Run 'vercel link' in the project root first."
  exit 1
fi

# Production vars required for LinkedIn demo (see DEPLOY.md)
VARS=(
  DATABASE_URL
  OPENAI_API_KEY
  OPENAI_MODEL_PARSE
  OPENAI_MODEL_ANALYZE
  OPENAI_MODEL_REWRITE
  OPENAI_MAX_TOKENS_PARSE
  OPENAI_MAX_TOKENS_ANALYZE
  OPENAI_MAX_TOKENS_REWRITE
  APP_ACCESS_PASSWORD
  BLOB_READ_WRITE_TOKEN
)

get_val() {
  local key="$1"
  grep -E "^${key}=" "$ENV_FILE" | head -1 | cut -d= -f2- | sed 's/^"//;s/"$//'
}

echo "Syncing to Vercel production (existing values will prompt to overwrite)..."

for key in "${VARS[@]}"; do
  val="$(get_val "$key" || true)"
  if [[ -z "${val:-}" ]]; then
    echo "Skip $key (empty in .env.local)"
    continue
  fi
  if [[ "$key" == "DATABASE_URL" && "$val" == *"localhost"* ]]; then
    echo "WARN: DATABASE_URL points to localhost — use Neon URL for production."
    continue
  fi
  echo "Setting $key..."
  printf '%s' "$val" | vercel env add "$key" production --force 2>/dev/null || \
    printf '%s' "$val" | vercel env add "$key" production
done

echo "Done. Redeploy: vercel --prod"
