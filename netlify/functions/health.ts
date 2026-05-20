const jsonHeaders = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
}

export default async function handler() {
  return new Response(
    JSON.stringify({
      ok: true,
      app: 'shanto-google-stitch-portfolio',
      mode: 'static-portfolio',
      version: '0.1.0',
      generatedAt: new Date().toISOString(),
      timezone: 'America/Chicago',
      capabilities: [
        {
          name: 'portfolio-ui',
          status: 'live',
          detail: 'Static React portfolio is served from Netlify.',
        },
        {
          name: 'contact-validation',
          status: 'live',
          detail: 'Contact function validates payloads and returns a reference without exposing secrets.',
        },
        {
          name: 'demo-gallery',
          status: 'static',
          detail: 'Nine public Netlify demo links are rendered from source-controlled data.',
        },
      ],
    }),
    { status: 200, headers: jsonHeaders },
  )
}

export const config = {
  path: '/api/health',
}
