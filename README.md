# Authentic Resume Customizer

Customize your resume for any target job while preserving authenticity. Unlike typical ATS tools, this app **never invents** experience, skills, metrics, or certifications — it only rewrites using evidence from your resume and your confirmed answers.

## Features

- Frictionless upload — no sign-in required
- Optional password gate for public sharing (`APP_ACCESS_PASSWORD`)
- Upload PDF or DOCX resumes + paste job descriptions
- Evidence-based gap analysis (Proven / Possible / Missing)
- Authentic role positioning (e.g. PM → BA) with a positioning brief
- Batch clarification questions for transferable experience
- Section-scoped rewrite: Summary, Skills, Tools, Languages, Experience
- Professional PDF export (Education, Certs, Projects, Contact preserved)

## Tech Stack

- Next.js 15, TypeScript, TailwindCSS, shadcn/ui
- PostgreSQL + Prisma ORM (Docker locally)
- OpenAI API (gpt-4o-mini for parsing, gpt-4o for analyze/rewrite)
- @react-pdf/renderer for PDF export

## Local Development

### Prerequisites

- Node.js 20+
- Docker (for local PostgreSQL)
- OpenAI API key

### Setup

1. Clone and install dependencies:

```bash
cd authentic-resume-customizer
npm install --legacy-peer-deps
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

Fill in `OPENAI_API_KEY`. Leave `APP_ACCESS_PASSWORD` empty for frictionless local dev.

3. Start PostgreSQL:

```bash
docker compose up -d
```

4. Run database migrations:

```bash
npm run db:migrate
```

5. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → **Get started** → upload resume + JD.

### Password protection (optional)

Set `APP_ACCESS_PASSWORD` in `.env.local` to require a shared password before using the app. Visitors are redirected to `/unlock`. Leave empty on localhost for no gate.

## Workflow

```
Upload → Gap analysis (+ positioning brief) → Questions → Generate → Download PDF
```

Four OpenAI calls per full run: parse resume, parse JD, gap analysis + questions, rewrite.

## Project Structure

```
app/                  # Next.js App Router pages
features/             # Feature modules (resume, gap-analysis, export, etc.)
lib/                  # Shared utilities, DB, AI client, validators
prompts/              # AI prompt templates
prisma/               # Database schema
components/           # UI components
```

## Environment Variables

See [`.env.example`](.env.example) for all variables.

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `APP_ACCESS_PASSWORD` | Optional shared password; empty = no gate |
| `OPENAI_API_KEY` | OpenAI API key |
| `OPENAI_MODEL_PARSE` | Model for resume/JD parsing (default: gpt-4o-mini) |
| `OPENAI_MODEL_ANALYZE` | Model for gap analysis (default: gpt-4o) |
| `OPENAI_MODEL_REWRITE` | Model for resume rewrite (default: gpt-4o) |
| `UPLOAD_DIR` | Local file storage path (default: ./uploads) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token for production file storage |

## Production Deployment

See [DEPLOY.md](DEPLOY.md) for Vercel + Neon setup.

## License

MIT
