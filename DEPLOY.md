# Production Deployment Guide

Deploy Authentic Resume Customizer to Vercel with Neon PostgreSQL and optional Vercel Blob storage.

## 1. Push to GitHub

```bash
git add .
git commit -m "Deploy authentic resume customizer"
git push -u origin main
```

## 2. Neon PostgreSQL

1. Create a project at [neon.tech](https://neon.tech)
2. Copy the connection string (pooled recommended for serverless)
3. Save as `DATABASE_URL`

## 3. Vercel Project

1. Import the GitHub repo at [vercel.com](https://vercel.com)
2. Framework preset: **Next.js**
3. Add environment variables:

```
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
OPENAI_MODEL_PARSE=gpt-4o-mini
OPENAI_MODEL_ANALYZE=gpt-4o
OPENAI_MODEL_REWRITE=gpt-4o
APP_ACCESS_PASSWORD=your-shared-password
BLOB_READ_WRITE_TOKEN=vercel_blob_...
```

Set `APP_ACCESS_PASSWORD` when sharing publicly (e.g. LinkedIn). Leave empty only if you want an open app.

## 4. Vercel Blob Storage (optional)

For production file uploads, use Vercel Blob:

1. In Vercel project → Storage → Create Blob store
2. Connect to project — this sets `BLOB_READ_WRITE_TOKEN` automatically

Without Blob, set `UPLOAD_DIR` only if your host supports persistent disk (not typical on Vercel).

## 5. Run Migrations

After first deploy, run migrations against production DB:

```bash
DATABASE_URL="your-neon-url" npx prisma migrate deploy
```

Or add to build command:

```
prisma migrate deploy && prisma generate && next build
```

## 6. Smoke Test

1. Visit production URL — enter app password if configured
2. Upload a resume + paste a JD
3. Review gap analysis and positioning brief
4. Answer questions (if any)
5. Generate and download PDF

## Cost Tips

- Parsing uses `gpt-4o-mini`; analysis and rewrite use `gpt-4o`
- Set an **OpenAI usage budget** at platform.openai.com → Settings → Limits
- Use `APP_ACCESS_PASSWORD` to limit who can trigger API calls
