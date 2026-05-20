# Threat Model

## Scope

Assets in scope:

- Public portfolio UI
- Demo-link gallery
- `/api/health`
- `/api/contact`
- Public-safe content and docs

Assets out of scope:

- Private recruiter communications
- User phone, exact address, DOB, identity documents, compensation, API keys, and client-sensitive data
- Third-party demo apps linked from the gallery

## Key Risks

| Risk | Mitigation |
| --- | --- |
| Contact form spam | Honeypot field, method restriction, length validation, JSON-only handler |
| Accidental sensitive data exposure | Public-safe content boundary in data, UI, manifest, README, and provenance doc |
| XSS through user input | Contact payload is not rendered back as HTML; function returns static messages |
| Clickjacking | `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` |
| Over-broad browser permissions | Netlify `Permissions-Policy` disables camera, microphone, geolocation, and payment |
| Third-party script exposure | No embedded external scripts; demo links open as outbound links |
| API secret leakage | No API keys are required; `.env.example` contains no secrets |

## Contact Function Boundary

`/api/contact` validates contact shape and returns an acceptance reference. It does not send email, create CRM records, write to a database, or call external APIs. Parent orchestration can later connect a delivery provider if needed, but that would require a new threat-model update.

## Security Headers

Headers are configured in `netlify.toml`:

- Content Security Policy
- X-Content-Type-Options
- X-Frame-Options
- Referrer-Policy
- Permissions-Policy
- Long-lived immutable caching for built assets
