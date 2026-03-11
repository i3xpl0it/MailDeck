# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability in MailDeck, please report it responsibly.

**Do NOT open a public GitHub issue for security vulnerabilities.**

### How to Report

1. Email: Send details to **security@maildeck.app** (or the maintainer's email).
2. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### What to Expect

- **Acknowledgment** within 48 hours
- **Assessment** within 7 days
- **Fix and disclosure** timeline coordinated with you

### Scope

The following are in scope:
- Authentication/authorization bypass
- Data exposure (email content, OAuth tokens, credentials)
- Cross-site scripting (XSS) in the web interface
- Server-side request forgery (SSRF)
- SQL/NoSQL injection
- Remote code execution
- Cryptographic weaknesses in token encryption

### Out of Scope

- Vulnerabilities in third-party dependencies (report upstream, but let us know)
- Denial of service attacks against self-hosted instances
- Social engineering attacks
- Issues requiring physical access to the server

## Security Best Practices for Self-Hosting

1. **Always use HTTPS** — Use the included Caddy reverse proxy for automatic TLS.
2. **Set strong encryption keys** — Generate `ENCRYPTION_KEY` with `openssl rand -hex 32`.
3. **Restrict registration** — Set `ALLOW_REGISTRATION=false` for private deployments.
4. **Keep Docker images updated** — Regularly pull the latest images.
5. **Firewall your ports** — Only expose ports 80/443 publicly. Keep 8080, 8090, 11434 internal.
6. **Backup your data** — Regularly backup the `data/` directory.
