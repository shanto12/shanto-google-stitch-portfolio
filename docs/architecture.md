# Architecture

## Overview

This app is a standalone Vite + React + TypeScript portfolio deployed as a static Netlify site with two Netlify Functions.

```mermaid
flowchart LR
  Visitor["Visitor browser"] --> React["React portfolio UI"]
  React --> DemoData["src/data/demos.ts"]
  React --> ProfileData["src/data/profile.ts"]
  React --> Health["/api/health"]
  React --> Contact["/api/contact"]
  Health --> NetlifyFunctions["Netlify Functions"]
  Contact --> Validation["Server-side validation"]
```

## Frontend

- `src/App.tsx` composes the page sections and local UI state.
- `src/data/demos.ts` contains all nine public demo links and purpose summaries.
- `src/data/profile.ts` contains public-safe positioning, achievements, skills, systems approach, and excluded content.
- `src/lib/contact.ts` shares client-side validation and submission behavior.
- `src/hooks/useHealth.ts` reads `/api/health` and degrades cleanly in plain Vite preview.

## Backend

- `netlify/functions/health.ts` reports app mode, version, timestamp, timezone, and capabilities.
- `netlify/functions/contact.ts` accepts POST JSON, validates shape and length, rejects honeypot submissions, and returns a reference.
- No messages are sent to third parties. No secrets are required.

## Deployment

- `netlify.toml` publishes `dist`, maps `/api/health` and `/api/contact`, and sets security headers.
- `npm run verify:production` is production-oriented and passed against `https://shanto-google-stitch-portfolio.netlify.app` after Netlify deployment.

## Failure Modes

- Local Vite preview cannot serve Netlify Functions. UI shows local mode and still validates contact shape.
- Production contact failures return a visible error message and do not silently discard user feedback.
- External demo links are opened in new tabs and are not embedded, reducing CSP and third-party script risk.
