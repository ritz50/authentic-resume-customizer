#!/usr/bin/env bash
# Push production env vars to linked Vercel project (values never printed).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="${ROOT}/.env.local"

if [[ ! -f "${ROOT}/.vercel/project.json" ]]; then
  echo "Run: vercel link"
  exit 1
fi

get_val() {
  local key="$1"
  grep -E "^${key}=" "$ENV_FILE" 2>/dev/null | head -1 | cut -d= -f2- | sed 's/^"//;s/"$//'
}

add_env() {
  local key="$1" val="$2"
  [[ -z "$val" ]] && return 0
  echo "  → $key"
  printf '%s' "$val" | vercel env add "$key" production --force 2>/dev/null || \
    printf '%s' "$val" | vercel env add "$key" production
}

# Demo password: use existing or generate (stored on Vercel only unless already in .env.local)
DEMO_PW="$(get_val APP_ACCESS_PASSWORD || true)"
if [[ -z "${DEMO_PW:-}" ]]; then
  DEMO_PW="$(openssl rand -base64 12 | tr -d '/+=' | head -c 16)"
  echo "Generated APP_ACCESS_PASSWORD (saved to Vercel only — share via DM): $DEMO_PW"
fi

DB_URL="$(get_val DATABASE_URL || true)"
if [[ "$DB_URL" == *"localhost"* ]]; then
  echo "ERROR: DATABASE_URL is localhost. Create Neon DB first:"
  echo "  1. Accept Neon terms: https://vercel.com/ritz50s-projects/~/integrations/accept-terms/neon"
  echo "  2. vercel install neon"
  echo "  3. Add pooled DATABASE_URL to .env.local, then re-run this script"
  exit 1
fi

OPENAI_KEY="$(get_val OPENAI_API_KEY || true)"
if [[ -z "${OPENAI_KEY:-}" || "$OPENAI_KEY" == sk-your-key-here* ]]; then
  echo "ERROR: Set OPENAI_API_KEY in .env.local"
  exit 1
fi

echo "Syncing env vars to Vercel production..."

add_env DATABASE_URL "$DB_URL"
add_env OPENAI_API_KEY "$OPENAI_KEY"
add_env OPENAI_MODEL_PARSE "$(get_val OPENAI_MODEL_PARSE || echo gpt-4o-mini)"
add_env OPENAI_MODEL_ANALYZE "$(get_val OPENAI_MODEL_ANALYZE || echo gpt-4o)"
add_env OPENAI_MODEL_REWRITE "$(get_val OPENAI_MODEL_REWRITE || echo gpt-4o)"
add_env OPENAI_MAX_TOKENS_PARSE "$(get_val OPENAI_MAX_TOKENS_PARSE || echo 4096)"
add_env OPENAI_MAX_TOKENS_ANALYZE "$(get_val OPENAI_MAX_TOKENS_ANALYZE || echo 6144)"
add_env OPENAI_MAX_TOKENS_REWRITE "$(get_val OPENAI_MAX_TOKENS_REWRITE || echo 8192)"
add_env APP_ACCESS_PASSWORD "$DEMO_PW"

BLOB="$(get_val BLOB_READ_WRITE_TOKEN || true)"
if [[ -n "${BLOB:-}" ]]; then
  add_env BLOB_READ_WRITE_TOKEN "$BLOB"
else
  echo "  (skip BLOB_READ_WRITE_TOKEN — link Blob store in Vercel dashboard for uploads)"
fi

echo "Done. Deploy: vercel --prod"
