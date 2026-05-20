const jsonHeaders = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
}

type ContactPayload = {
  name?: unknown
  email?: unknown
  company?: unknown
  message?: unknown
  website?: unknown
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(request: Request) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: jsonHeaders })
  }

  if (request.method !== 'POST') {
    return respond(405, {
      ok: false,
      status: 'rejected',
      message: 'Use POST for contact submissions.',
    })
  }

  let payload: ContactPayload
  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return respond(400, {
      ok: false,
      status: 'rejected',
      message: 'Invalid JSON payload.',
    })
  }

  const errors = validate(payload)
  if (errors.length > 0) {
    return respond(422, {
      ok: false,
      status: 'rejected',
      message: 'Please fix the contact details.',
      errors,
    })
  }

  return respond(202, {
    ok: true,
    status: 'accepted',
    message: 'Request received. Shanto can follow up through the provided professional contact context.',
    reference: createReference(),
  })
}

function validate(payload: ContactPayload) {
  const errors: string[] = []
  const name = stringValue(payload.name)
  const email = stringValue(payload.email)
  const company = stringValue(payload.company)
  const message = stringValue(payload.message)
  const website = stringValue(payload.website)

  if (website.length > 0) {
    errors.push('Submission rejected.')
  }

  if (name.length < 2 || name.length > 120) {
    errors.push('Name must be between 2 and 120 characters.')
  }

  if (!emailPattern.test(email) || email.length > 180) {
    errors.push('Use a valid email address.')
  }

  if (company.length < 2 || company.length > 180) {
    errors.push('Company or context must be between 2 and 180 characters.')
  }

  if (message.length < 20 || message.length > 1400) {
    errors.push('Message must be between 20 and 1400 characters.')
  }

  return errors
}

function stringValue(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function createReference() {
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10)
  return `portfolio-${Date.now().toString(36)}-${randomPart}`
}

function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: jsonHeaders,
  })
}

export const config = {
  path: '/api/contact',
}
