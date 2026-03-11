# MailDeck

**One inbox. All accounts. Yours forever.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](docker-compose.yml)

MailDeck is a free, open-source email management app that brings all your email accounts — Gmail, Outlook, Yahoo, and any IMAP server — into a single, clean dashboard. Unlike SaaS alternatives, MailDeck runs entirely on your own server. Your emails never leave your infrastructure. AI-assisted writing runs locally via Ollama, requiring no API keys and making zero external calls. Deploy in under 5 minutes with Docker Compose.

## Features

- **Unified Inbox** — All your email accounts in one interface with color-coded badges
- **Gmail & Outlook OAuth** — Secure OAuth2 integration, no app passwords needed
- **Generic IMAP/SMTP** — Connect Yahoo, ProtonMail Bridge, or any IMAP server
- **Local AI Writer** — Powered by Ollama (Llama 3.2) — runs on CPU, no API keys
- **Compose & Reply** — Rich text editor with AI-assisted writing and tone control
- **Scheduled Sends** — Write now, send later with date/time scheduling
- **Email Templates** — Create reusable templates with variable substitution
- **Full-Text Search** — Search across all accounts by sender, subject, and body
- **Zero Telemetry** — No analytics, no tracking, no external calls except to your email providers
- **Self-Hosted** — Docker Compose deploy on any server, VPS, or home lab
- **MIT Licensed** — Fork it, modify it, contribute to it

## Quick Start

```bash
git clone https://github.com/your-username/maildeck.git
cd maildeck
cp .env.example .env
docker compose up -d
```

Then open http://localhost:3000 in your browser.

### First-Time Setup

1. **PocketBase Admin** — Visit http://localhost:8090/_/ to create your admin account
2. **Create a user** — Sign up via the web UI at http://localhost:3000/signup
3. **Connect accounts** — Go to Settings and add your email accounts
4. **Pull AI model** — The Ollama container will be ready; pull the model:
   ```bash
   docker compose exec ollama ollama pull llama3.2
   ```

## Configuration

Copy `.env.example` to `.env` and configure:

### Required

| Variable | Description |
|----------|-------------|
| `ENCRYPTION_KEY` | 32-byte hex key for token encryption. Generate: `openssl rand -hex 32` |
| `PB_ADMIN_EMAIL` | PocketBase admin email |
| `PB_ADMIN_PASSWORD` | PocketBase admin password |

### Gmail OAuth (Optional)

To connect Gmail accounts:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable the **Gmail API**
4. Create **OAuth 2.0 Client ID** (Web application type)
5. Add `http://localhost:8080/api/accounts/callback/gmail` as an authorized redirect URI
6. Copy the Client ID and Secret to your `.env`:
   ```
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

### Outlook OAuth (Optional)

To connect Outlook/Hotmail accounts:

1. Go to [Azure Portal](https://portal.azure.com/) > App Registrations
2. Register a new application
3. Add `http://localhost:8080/api/accounts/callback/outlook` as a redirect URI
4. Copy the Application ID and create a client secret
5. Add to your `.env`:
   ```
   MICROSOFT_CLIENT_ID=your-client-id
   MICROSOFT_CLIENT_SECRET=your-client-secret
   ```

### AI Writer

By default, MailDeck uses **Ollama** running locally in Docker. No API keys needed.

| Variable | Default | Description |
|----------|---------|-------------|
| `AI_PROVIDER` | `ollama` | AI backend: `ollama`, `openai`, `anthropic`, `lmstudio` |
| `OLLAMA_MODEL` | `llama3.2` | Ollama model name |
| `OPENAI_API_KEY` | — | Only if `AI_PROVIDER=openai` |
| `ANTHROPIC_API_KEY` | — | Only if `AI_PROVIDER=anthropic` |

### Access Control

| Variable | Default | Description |
|----------|---------|-------------|
| `ALLOW_REGISTRATION` | `true` | Set `false` for personal/private deployments |
| `SHOW_LANDING_PAGE` | `true` | Set `false` to skip landing page |

## Architecture

```
┌──────────┐    ┌──────────┐    ┌────────────┐    ┌──────────┐
│  Caddy   │───▶│   Web    │    │    API     │───▶│  Ollama  │
│ (HTTPS)  │    │ (React)  │    │ (Express)  │    │ (Local AI)│
└──────────┘    └──────────┘    └────────────┘    └──────────┘
                                       │
                                ┌──────────────┐
                                │  PocketBase  │
                                │  (Auth + DB) │
                                └──────────────┘
```

| Service | Port | Purpose |
|---------|------|---------|
| `web` | 3000 | React frontend (Vite + Tailwind + shadcn/ui) |
| `api` | 8080 | Node.js/Express API (sync, send, AI) |
| `pocketbase` | 8090 | Auth, database (SQLite), file storage |
| `ollama` | 11434 | Local AI model server |
| `caddy` | 80/443 | Reverse proxy with auto TLS |

## Project Structure

```
maildeck/
├── .github/                 # CI/CD, issue templates, PR template
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       ├── ci.yml           # Lint + typecheck on PR
│       └── docker.yml       # Build & push Docker images on tag
├── apps/
│   ├── web/                 # React frontend
│   │   ├── src/
│   │   │   ├── components/  # App shell, reusable UI
│   │   │   ├── pages/       # Route pages (Inbox, Compose, Settings...)
│   │   │   ├── hooks/       # React hooks (useAuth, etc.)
│   │   │   ├── lib/         # Utilities, PocketBase client
│   │   │   └── styles/      # Global CSS with Tailwind
│   │   └── Dockerfile
│   └── api/                 # Node.js API service
│       ├── src/
│       │   ├── routes/      # Express routes (accounts, sync, send, ai)
│       │   ├── sync/        # Email sync engines (Gmail, IMAP)
│       │   ├── middleware/   # Auth middleware
│       │   └── utils/       # Encryption, PocketBase client
│       └── Dockerfile
├── pocketbase/
│   └── pb_migrations/       # Database schema migrations
├── ollama/
│   └── Modelfile            # Default AI model config
├── caddy/
│   └── Caddyfile            # Reverse proxy config
├── docker-compose.yml       # Production deployment
├── docker-compose.dev.yml   # Development (PocketBase + Ollama only)
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE                  # MIT
```

## Development

### Prerequisites

- Node.js 20+
- Docker & Docker Compose

### Local Development

```bash
# Start PocketBase and Ollama
docker compose -f docker-compose.dev.yml up -d

# Start API (Terminal 1)
cd apps/api
npm install
npm run dev

# Start Web (Terminal 2)
cd apps/web
npm install
npm run dev
```

- Web UI: http://localhost:5173 (Vite dev server with HMR)
- API: http://localhost:8080
- PocketBase Admin: http://localhost:8090/_/

## GPU Acceleration (Optional)

For faster AI responses, uncomment the GPU block in `docker-compose.yml`:

```yaml
ollama:
  deploy:
    resources:
      reservations:
        devices:
          - driver: nvidia
            count: 1
            capabilities: [gpu]
```

Requires [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html).

## Security Checklist

- [ ] Generate a strong `ENCRYPTION_KEY` with `openssl rand -hex 32`
- [ ] Change `PB_ADMIN_PASSWORD` from the default
- [ ] Set `ALLOW_REGISTRATION=false` for private deployments
- [ ] Use HTTPS in production (Caddy handles this automatically with a domain)
- [ ] Only expose ports 80/443 publicly; keep 8080, 8090, 11434 internal
- [ ] Regularly backup the `data/` directory

## Roadmap

### MVP (v1.0)
- [x] Docker Compose one-command deploy
- [x] Gmail + Outlook OAuth + Generic IMAP
- [x] Unified inbox with search and filters
- [x] Compose + reply + schedule sends
- [x] Local Ollama AI writer
- [x] Single-user and invite-only modes

### Phase 2
- [ ] Email templates with variable substitution
- [ ] Browser push notifications via ntfy.sh
- [ ] Keyboard shortcuts (Vim-style)
- [ ] Dark mode
- [ ] Email marketing / bulk send

### Phase 3
- [ ] Team shared inboxes
- [ ] Plugin/extension API
- [ ] Mobile app (Capacitor)
- [ ] Analytics dashboard
- [ ] JMAP protocol support

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions, code style, and PR guidelines.

## Security

For responsible disclosure of security vulnerabilities, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) — Your emails, your server, your rules.
