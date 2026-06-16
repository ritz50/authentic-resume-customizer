# LinkedIn Demo Checklist

Use this before sharing the app on LinkedIn (password-protected demo).

## Cost and privacy (read first)

- **Your OpenAI key** bills for every visitor who completes a run (~5–7 API calls per person).
- Each visitor gets **their own** resume/JD processed — not your summary or data.
- Resumes are stored in **your** database (Neon + Blob). Demo only.

## 1. Vercel environment variables

In [Vercel Dashboard](https://vercel.com) → Project → Settings → Environment Variables (Production):

| Variable | Value |
|----------|--------|
| `DATABASE_URL` | Neon PostgreSQL URL (not localhost) |
| `OPENAI_API_KEY` | Your OpenAI key |
| `OPENAI_MODEL_PARSE` | `gpt-4o-mini` |
| `OPENAI_MODEL_ANALYZE` | `gpt-4o` |
| `OPENAI_MODEL_REWRITE` | `gpt-4o` |
| `APP_ACCESS_PASSWORD` | Shared demo password (share via DM only) |
| `BLOB_READ_WRITE_TOKEN` | From Vercel Blob (for file uploads) |

Or after `vercel link`, from project root:

```bash
# Set APP_ACCESS_PASSWORD in .env.local first, and Neon DATABASE_URL
chmod +x scripts/sync-vercel-env.sh
./scripts/sync-vercel-env.sh
```

## 2. OpenAI spending limit

1. Open [platform.openai.com/settings/organization/limits](https://platform.openai.com/settings/organization/limits)
2. Set a **monthly budget** (e.g. $20–50 for a small demo)
3. Enable email alerts

## 3. Deploy

```bash
git push origin main   # or your branch — Vercel auto-deploys if Git linked

# Or manual deploy:
vercel link
npx prisma migrate deploy   # against Neon: DATABASE_URL="..." npx prisma migrate deploy
vercel --prod
```

Build command (recommended):

```
prisma migrate deploy && prisma generate && next build
```

## 4. Smoke test (production)

1. Open your Vercel URL → `/unlock` → enter `APP_ACCESS_PASSWORD`
2. Upload resume + paste JD
3. Review gap analysis → answer questions → generate → download PDF

## 5. LinkedIn post

**Public post (no password in post):**

> I built a small resume customizer that reframes your real experience toward a target role — gap analysis, a few questions, then a customized PDF. Evidence-based only (no invented bullets). Demo link: [YOUR_VERCEL_URL]. Password by DM if you'd like to try it.

**Share password only in DMs** to people you trust.

## Optional hardening

- Rotate `APP_ACCESS_PASSWORD` after the demo week
- Watch OpenAI usage dashboard daily
- Remove or change password when demo ends
