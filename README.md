# Shanto Google Stitch Portfolio

Standalone Vite + React + TypeScript portfolio for Shanto Mathew.

The site is public-safe by design: it includes name, Dallas-Fort Worth metro, role positioning, public achievement metrics, skill taxonomy, nine public Netlify demo links, production evidence, and a minimal contact workflow. It excludes phone, exact address, DOB, identity documents, private recruiter details, compensation, API keys, and client-sensitive details.

## Stack

- Vite, React, TypeScript
- Netlify Functions at `/api/health` and `/api/contact`
- Vitest and Testing Library
- Playwright desktop/mobile e2e
- Netlify security headers and API redirects

## Scripts

```bash
npm install
npm run verify
npm run verify:release
npm run audit:prod
npm run e2e:prod
npm run verify:production
```

`verify:production` expects the default production URL `https://shanto-google-stitch-portfolio.netlify.app` unless `PLAYWRIGHT_BASE_URL` is set.

## Local Development

```bash
npm run dev
```

Vite local preview does not run Netlify Functions. The UI handles this by showing local mode and validating contact submissions locally. Use Netlify production or `netlify dev` outside this worker scope when validating real function routing.

## Demo Links

The nine live demo URLs are stored in `src/data/demos.ts` and mirrored in `demo.manifest.json`.
