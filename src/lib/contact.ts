import type { ContactPayload, ContactResponse } from './types'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactPayload(payload: ContactPayload) {
  const errors: string[] = []

  if (payload.website?.trim()) {
    errors.push('Submission rejected.')
  }

  if (payload.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters.')
  }

  if (!emailPattern.test(payload.email.trim())) {
    errors.push('Use a valid email address.')
  }

  if (payload.company.trim().length < 2) {
    errors.push('Add a company or context.')
  }

  if (payload.message.trim().length < 20) {
    errors.push('Message must be at least 20 characters.')
  }

  return {
    ok: errors.length === 0,
    errors,
  }
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const validation = validateContactPayload(payload)
  if (!validation.ok) {
    return {
      ok: false,
      status: 'rejected',
      message: 'Please fix the highlighted contact details.',
      errors: validation.errors,
    }
  }

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      return (await response.json()) as ContactResponse
    }

    if (response.status === 404) {
      return localValidationResponse()
    }

    return {
      ok: false,
      status: 'rejected',
      message: `Contact function returned HTTP ${response.status}. Try again from the deployed Netlify site.`,
    }
  } catch {
    return localValidationResponse()
  }
}

function localValidationResponse(): ContactResponse {
  return {
    ok: true,
    status: 'validated-local',
    message: 'Message validated locally. The deployed Netlify contact function will process this workflow.',
    reference: 'local-preview',
  }
}
