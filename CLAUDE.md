# CLAUDE.md — MailDeck Project Guide

## Project Overview

MailDeck is a 100% self-hosted, zero-cost, zero-telemetry unified email manager. MIT licensed.

**Tagline:** "One inbox. All accounts. Yours forever."

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS + shadcn/ui |
| Backend | Node.js + Express + TypeScript |
| Database | PocketBase (embedded SQLite) |
| AI | Ollama (local, Llama 3.2) |
| Containerization | Docker + Docker Compose |
| Reverse Proxy | Caddy (auto TLS) |

## Design System: "Dark Luxe"

The UI follows a dark-first "Dark Luxe" design direction (Linear meets Superhuman meets Vercel).

**Key principles:**
- Deep dark backgrounds with layered darkness (`#080C14` → `#0D1117` → `#131A26`)
- Electric violet-to-blue gradient accent (`#7C3AED` → `#3B82F6`)
- Subtle glow effects and micro-animations
- Razor-sharp Inter typography
- Every element should feel intentional and expensive

**CSS classes available:**
- `.card-luxe` — Card with subtle inner glow, hover violet glow
- `.btn-primary` — Gradient CTA with glow shadow, hover lift
- `.btn-ghost` — Transparent button with border
- `.input-luxe` — Dark elevated input with violet focus ring
- `.text-gradient` — Violet-to-blue gradient text
- `.badge-luxe` — Small pill badge with violet tint
- `.glow-ring` — Focus-within violet glow on containers
- `.animate-fade-in`, `.animate-slide-up`, `.animate-glow-pulse` — Animations

**Color variables:** See `apps/web/src/styles/globals.css` for full CSS custom properties.

## Repository Structure

```
apps/web/         — React frontend (Vite dev server port 5173, prod port 3000)
apps/api/         — Node.js/Express API (port 8080)
pocketbase/       — PocketBase migrations
ollama/           — Ollama Modelfile
caddy/            — Caddyfile reverse proxy
docker-compose.yml    — Production
docker-compose.dev.yml — Development (PocketBase + Ollama only)
```

## Development Commands

```bash
# Start infrastructure (PocketBase + Ollama)
docker compose -f docker-compose.dev.yml up -d

# Frontend dev
cd apps/web && npm install && npm run dev

# API dev
cd apps/api && npm install && npm run dev

# Lint
cd apps/web && npm run lint
cd apps/api && npm run lint

# Typecheck
cd apps/web && npm run typecheck
cd apps/api && npm run typecheck

# Full production stack
docker compose up -d
```

## Key Architecture Decisions

1. **PocketBase over Supabase** — Single binary, self-hosted, zero external dependencies
2. **Ollama over OpenAI** — Privacy-first, runs on CPU, no API keys
3. **AES-256-GCM encryption** — All OAuth tokens encrypted at rest with `ENCRYPTION_KEY`
4. **Server-side email access** — All provider API calls made from the API service, never from the frontend
5. **PocketBase real-time subscriptions** — Live inbox updates without polling from the frontend

## Collections (PocketBase)

- `connected_accounts` — OAuth tokens, IMAP credentials (encrypted)
- `emails` — Synced email messages
- `email_attachments` — Attachment metadata + storage paths
- `scheduled_emails` — Emails queued for future sending
- `templates` — Reusable email templates with variables

All collections have RLS: `@request.auth.id = user`

## API Routes

```
POST /api/accounts/connect/gmail     — Gmail OAuth initiation
GET  /api/accounts/callback/gmail    — Gmail token exchange
POST /api/accounts/connect/imap      — IMAP credential storage
POST /api/sync/:accountId            — Manual sync trigger
GET  /api/sync/all                   — Sync all accounts
POST /api/send                       — Send email
POST /api/send/scheduled             — Schedule email
POST /api/ai/write                   — AI writing (streams response)
POST /api/ai/summarize               — Thread summarization
```

## Environment Variables

See `.env.example` for all configurable options. Key ones:
- `ENCRYPTION_KEY` — Required. Generate with `openssl rand -hex 32`
- `AI_PROVIDER` — `ollama` (default), `openai`, `anthropic`, `lmstudio`
- `ALLOW_REGISTRATION` — `true`/`false` for multi/single user
- `SYNC_INTERVAL_SECONDS` — Email polling interval (default 60)

## Git Conventions

- Branch naming: `feat/`, `fix/`, `docs/`, `chore/`
- PR template at `.github/PULL_REQUEST_TEMPLATE.md`
- CI runs lint + typecheck on every PR
- Docker images built on version tags

## Security Notes

- Never store plaintext passwords or tokens
- All email provider calls are server-side only
- OAuth tokens encrypted with AES-256-GCM before PocketBase storage
- Frontend never has access to raw tokens
- Rate limiting on send endpoints (100 sends/hour)
