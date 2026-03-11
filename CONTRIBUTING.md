# Contributing to MailDeck

Thank you for your interest in contributing to MailDeck! This guide will help you get started.

## Development Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/)
- [Git](https://git-scm.com/)

### Getting Started

1. **Fork the repository** on GitHub.

2. **Clone your fork**:
   ```bash
   git clone https://github.com/your-username/maildeck.git
   cd maildeck
   ```

3. **Copy environment config**:
   ```bash
   cp .env.example .env
   ```

4. **Start the development stack**:
   ```bash
   docker compose -f docker-compose.dev.yml up
   ```

   This starts PocketBase and Ollama. The web and API services run locally for hot reload.

5. **Install dependencies and start dev servers**:
   ```bash
   # Terminal 1 — API
   cd apps/api
   npm install
   npm run dev

   # Terminal 2 — Web
   cd apps/web
   npm install
   npm run dev
   ```

6. **Access the app**:
   - Web UI: http://localhost:5173
   - API: http://localhost:8080
   - PocketBase Admin: http://localhost:8090/_/

## Branch Naming Convention

- `feat/` — New features (e.g., `feat/dark-mode`)
- `fix/` — Bug fixes (e.g., `fix/gmail-sync-crash`)
- `docs/` — Documentation changes
- `chore/` — Maintenance tasks (e.g., `chore/update-deps`)
- `refactor/` — Code refactoring with no behavior change

## Code Style

- **Linting**: ESLint is enforced on all PRs via CI.
- **Formatting**: Prettier is configured — run `npm run format` before committing.
- **TypeScript**: Strict mode is enabled. No `any` types unless absolutely necessary.
- **Imports**: Use absolute imports with `@/` prefix for the web app.

## Making a Pull Request

1. Create a new branch from `main`:
   ```bash
   git checkout -b feat/your-feature main
   ```

2. Make your changes and test locally.

3. Run linting and tests:
   ```bash
   # In apps/web or apps/api
   npm run lint
   npm run typecheck
   npm run test
   ```

4. Commit with a descriptive message:
   ```bash
   git commit -m "feat: add dark mode toggle to settings"
   ```

5. Push and create a PR against `main`.

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation only
- `style:` — Formatting, missing semicolons, etc.
- `refactor:` — Code change that neither fixes a bug nor adds a feature
- `test:` — Adding or updating tests
- `chore:` — Build process, dependencies, or tooling

## Good First Issues

Look for issues labeled [`good first issue`](../../labels/good%20first%20issue) — these are great starting points for new contributors.

## Reporting Security Issues

Please do **not** open a public issue for security vulnerabilities. See [SECURITY.md](SECURITY.md) for responsible disclosure instructions.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
