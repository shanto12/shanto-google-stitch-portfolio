import { expect, test, type Page } from '@playwright/test'

const productionTarget = Boolean(process.env.PLAYWRIGHT_BASE_URL)

function collectFailures(page: Page) {
  const failures: string[] = []

  page.on('pageerror', (error) => failures.push(`pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') {
      failures.push(`console: ${message.text()}`)
    }
  })
  page.on('requestfailed', (request) => {
    failures.push(`requestfailed: ${request.url()} ${request.failure()?.errorText ?? ''}`)
  })
  page.on('response', (response) => {
    const currentUrl = page.url()
    if (!currentUrl) return

    const current = new URL(currentUrl)
    const target = new URL(response.url())
    if (current.origin === target.origin && response.status() >= 400) {
      failures.push(`http ${response.status()}: ${response.url()}`)
    }
  })

  return failures
}

async function mockLocalApi(page: Page) {
  if (productionTarget) return

  await page.route('**/api/health', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: true,
        app: 'shanto-google-stitch-portfolio',
        mode: 'static-portfolio',
        version: '0.1.0',
        generatedAt: '2026-05-20T15:00:00.000Z',
        timezone: 'America/Chicago',
        capabilities: [],
      }),
    })
  })

  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 202,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: true,
        status: 'accepted',
        message: 'Request received. Shanto can follow up through the provided professional contact context.',
        reference: 'portfolio-e2e',
      }),
    })
  })
}

async function chooseFilter(page: Page, name: string) {
  const button = page.getByRole('button', { name, exact: true })
  await button.scrollIntoViewIfNeeded()
  await button.click()
  await expect(button).toHaveAttribute('aria-pressed', 'true')
}

test('primary portfolio controls and contact workflow work', async ({ page, isMobile }) => {
  await mockLocalApi(page)
  const failures = collectFailures(page)
  await page.goto('/')

  await expect(page).toHaveTitle(/Shanto Mathew/)
  await expect(page.getByRole('heading', { name: 'Shanto Mathew' })).toBeVisible()
  await expect(page.locator('#home').getByText('Senior AI Security Automation Engineer and Agentic AI Builder')).toBeVisible()
  await expect(page.getByTestId('api-health')).toContainText(/API live/)

  await page.getByRole('link', { name: 'Explore demo evidence' }).click()
  await expect(page.getByRole('heading', { name: 'Nine public Netlify demos' })).toBeInViewport()

  await chooseFilter(page, 'Security Automation')
  await expect(page.getByRole('heading', { name: 'Security Ops Playbook Analyzer' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Grok Medical Frontdesk' })).toHaveCount(0)

  await chooseFilter(page, 'Voice AI')
  await expect(page.getByRole('heading', { name: 'Grok Medical Frontdesk' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Security Ops Playbook Analyzer' })).toHaveCount(0)

  await chooseFilter(page, 'Revenue AI')
  await expect(page.getByRole('heading', { name: 'Y22 AI Sales Roleplay' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Flux Atlas Demo' })).toHaveCount(0)

  await chooseFilter(page, 'Experience AI')
  await expect(page.getByRole('heading', { name: 'Flux Atlas Demo' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Y22 AI Sales Roleplay' })).toHaveCount(0)

  await chooseFilter(page, 'All')
  await expect(page.getByRole('link', { name: /Open live demo/i })).toHaveCount(9)

  const demoLinks = await page
    .getByRole('link', { name: /Open live demo/i })
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href))
  expect(demoLinks).toHaveLength(9)
  for (const url of demoLinks) {
    expect(url).toMatch(/^https:\/\/.+\.netlify\.app\/$/)
  }

  await page.getByRole('button', { name: 'Copy proof brief' }).click()
  await expect(page.getByRole('button', { name: /Proof brief/ })).toBeVisible()

  if (!isMobile) {
    const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' })
    for (const section of ['Achievements', 'Skills', 'Demos', 'Approach', 'Contact']) {
      await primaryNav.getByRole('link', { name: section, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#${section.toLowerCase()}`))
    }
  }

  await page.getByRole('link', { name: 'Contact workflow' }).click()
  await expect(page.getByRole('heading', { name: 'Contact workflow' })).toBeInViewport()
  await page.getByLabel('Name').fill('Avery Recruiter')
  await page.getByLabel('Email').fill('avery@example.com')
  await page.getByLabel('Company or context').fill('Security platform team')
  await page.getByLabel('Message').fill('I would like to discuss an AI security automation role with Shanto.')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByTestId('contact-status')).toContainText(/Request received/)

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)

  expect(failures).toEqual([])
})
