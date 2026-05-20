# Test Evidence

Verified: May 20, 2026, 6:38 PM CDT

- Production URL: https://shanto-google-stitch-portfolio.netlify.app
- Netlify site ID: `d280e0dc-cb5f-4fa4-82c4-ce32c5d7a909`
- Netlify production deploy ID: `6a0e42386d7ad145d6807828`
- GitHub source: https://github.com/shanto12/shanto-google-stitch-portfolio
- Source provenance: Google Stitch project exported through Google AI Studio Build using Gemini 3.5 Flash; unverified generated claims were excluded from production content.

## Evidence Matrix

| Requirement | Status | Evidence mode | Notes |
| --- | --- | --- | --- |
| Test deployed Netlify URL | Verified | Playwright production + Netlify plugin | `PLAYWRIGHT_BASE_URL=https://shanto-google-stitch-portfolio.netlify.app npm run verify:production` passed against the production URL; Netlify deploy was ready with framework `vite` and two functions. |
| Real Chrome profile final pass | Verified | Real Chrome | Used Shanto's real Google Chrome profile on the production URL. LastPass and other profile extensions were visible. |
| Primary controls, tabs, buttons, forms, workflows | Verified | Real Chrome + Playwright | Real Chrome clicked copy proof brief, nav links, demo filters, evidence anchor, and submitted the contact form with fake QA data. Playwright covered desktop and mobile workflows. |
| Auth, logout/login, password-manager behavior | Not applicable | Architecture review + Real Chrome | The portfolio has no auth, login, logout, or password field. LastPass appeared in real Chrome fields; no credential-save prompt was relevant. |
| API calls | Verified | API + Playwright | `/api/health` returned app `shanto-google-stitch-portfolio`; `/api/contact` accepted a valid JSON payload and rejected invalid shape. |
| Backend/runner jobs and task completion | Not applicable | Architecture review | The backend is deterministic Netlify Functions only; there are no queue workers, scheduled jobs, or long-running runners. |
| Desktop layout | Verified | Playwright production | Production desktop Chromium workflow passed without layout blockers. |
| Mobile layout | Verified | Playwright production | Production mobile Chromium workflow passed without layout blockers. |
| Console errors and failed network requests | Verified | Playwright production | E2E collectors failed the run on page errors, console errors, failed requests, or same-origin HTTP failures; production run passed. |
| Security headers and CSP | Verified | Headers | Production `curl -D -` returned CSP, HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, Referrer-Policy, and Permissions-Policy. |
| Production npm audit | Verified | npm audit | `npm audit --omit=dev` completed with 0 vulnerabilities in the release and production verification scripts. |
| Public Netlify demo links | Verified | Link check | All nine outbound Netlify demo URLs returned HTTP 200 on May 20, 2026. |

## Commands Recorded

```bash
npm run verify:release
PLAYWRIGHT_BASE_URL=https://shanto-google-stitch-portfolio.netlify.app npm run verify:production
curl -sS -D - -o /dev/null https://shanto-google-stitch-portfolio.netlify.app
curl -sS https://shanto-google-stitch-portfolio.netlify.app/api/health
curl -sS -X POST https://shanto-google-stitch-portfolio.netlify.app/api/contact -H 'content-type: application/json' --data '{"name":"Real Chrome Reviewer","email":"chrome-reviewer@example.com","company":"Real Chrome production pass","message":"Testing the deployed portfolio contact workflow in the real Chrome profile."}'
```

## External Demo Link Check

```text
200 https://security-ops-playbook-analyzer.netlify.app/
200 https://grok-medical-frontdesk.netlify.app/
200 https://grok-experience-navigator.netlify.app/
200 https://nocturne-ai-hotel.netlify.app/
200 https://y22-ai-sales-roleplay.netlify.app/
200 https://elevenlabs-forward-deployed-engineer.netlify.app/
200 https://vapi-pilot-command-center.netlify.app/
200 https://gp-agentic-revenue-ops.netlify.app/
200 https://flux-atlas-demo.netlify.app/
```
