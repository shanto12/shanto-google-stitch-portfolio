import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { demos } from './data/demos'
import { validateContactPayload } from './lib/contact'

function mockFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)

      if (url.endsWith('/api/health')) {
        return new Response(
          JSON.stringify({
            ok: true,
            app: 'shanto-google-stitch-portfolio',
            mode: 'static-portfolio',
            version: '0.1.0',
            generatedAt: '2026-05-20T15:00:00.000Z',
            timezone: 'America/Chicago',
            capabilities: [],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        )
      }

      if (url.endsWith('/api/contact') && init?.method === 'POST') {
        return new Response(
          JSON.stringify({
            ok: true,
            status: 'accepted',
            message: 'Request received. Shanto can follow up through the provided professional contact context.',
            reference: 'portfolio-test',
          }),
          { status: 202, headers: { 'content-type': 'application/json' } },
        )
      }

      return new Response('{}', { status: 404 })
    }),
  )
}

describe('portfolio app', () => {
  beforeEach(() => {
    mockFetch()
  })

  it('renders Shanto public-safe positioning and all demo links', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Shanto Mathew' })).toBeVisible()
    expect(screen.getAllByText('Senior AI Security Automation Engineer and Agentic AI Builder').length).toBeGreaterThan(0)
    expect(screen.getByText('Dallas-Fort Worth')).toBeVisible()
    const liveDemoLinks = screen.getAllByRole('link', { name: /Open live demo/i })
    const hrefs = liveDemoLinks.map((link) => link.getAttribute('href'))
    expect(liveDemoLinks).toHaveLength(9)

    for (const demo of demos) {
      expect(screen.getByRole('heading', { name: demo.title })).toBeVisible()
      expect(hrefs).toContain(demo.url)
    }

    expect(await screen.findByTestId('api-health')).toHaveTextContent('API live')
  })

  it('filters the demo gallery by category', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Security Automation' }))
    const grid = screen.getByTestId('demo-grid')
    expect(within(grid).getByRole('heading', { name: 'Security Ops Playbook Analyzer' })).toBeVisible()
    expect(within(grid).queryByRole('heading', { name: 'Grok Medical Frontdesk' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'All' }))
    expect(within(grid).getAllByRole('link', { name: /Open live demo/i })).toHaveLength(9)
  })

  it('validates and submits the contact workflow', async () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Avery Recruiter' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'avery@example.com' } })
    fireEvent.change(screen.getByLabelText('Company or context'), { target: { value: 'Security platform team' } })
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'I would like to discuss an AI security automation role.' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Send message/i }))

    expect(await screen.findByTestId('contact-status')).toHaveTextContent('Request received')
    expect(screen.getByText('Reference: portfolio-test')).toBeVisible()
  })
})

describe('contact validation', () => {
  it('rejects short or malformed payloads', () => {
    const result = validateContactPayload({
      name: 'A',
      email: 'not-email',
      company: '',
      message: 'short',
      website: '',
    })

    expect(result.ok).toBe(false)
    expect(result.errors).toContain('Use a valid email address.')
  })
})
