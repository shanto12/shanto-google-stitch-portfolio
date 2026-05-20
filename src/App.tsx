import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  ExternalLink,
  FileCheck2,
  Gauge,
  Layers3,
  Mail,
  MapPin,
  Network,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { demoCategories, demos } from './data/demos'
import {
  achievements,
  approachSteps,
  excludedPublicContent,
  productionEvidence,
  profile,
  skillGroups,
} from './data/profile'
import { publicDataProvenance } from './data/provenance'
import { useHealth } from './hooks/useHealth'
import { submitContact, validateContactPayload } from './lib/contact'
import type { ContactPayload, ContactResponse, DemoCategory, DemoItem, IconComponent } from './lib/types'

type DemoFilter = (typeof demoCategories)[number]

const initialContact: ContactPayload = {
  name: '',
  email: '',
  company: '',
  message: '',
  website: '',
}

const categoryIcons: Record<DemoCategory, IconComponent> = {
  'Security Automation': ShieldCheck,
  'Voice AI': Bot,
  'Revenue AI': Network,
  'Experience AI': Sparkles,
}

const accentLabels: Record<DemoItem['accent'], string> = {
  blue: 'Blue evidence panel',
  green: 'Green automation panel',
  yellow: 'Yellow agent panel',
  red: 'Red production panel',
  gray: 'Gray command panel',
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Achievements />
        <Skills />
        <DemoGallery />
        <SystemsApproach />
        <ProductionEvidence />
        <ContactWorkflow />
      </main>
      <Footer />
    </>
  )
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Shanto Mathew portfolio home">
        <span className="brand-mark" aria-hidden="true">
          <ShieldCheck size={20} />
        </span>
        <span>Shanto Mathew</span>
      </a>
      <nav className="primary-nav" aria-label="Primary navigation">
        <a href="#achievements">Achievements</a>
        <a href="#skills">Skills</a>
        <a href="#demos">Demos</a>
        <a href="#approach">Approach</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="header-cta" href="#contact">
        Contact workflow
        <Mail size={17} />
      </a>
    </header>
  )
}

function Hero() {
  const [copyState, setCopyState] = useState('Copy proof brief')

  async function copyProofBrief() {
    const proofBrief = `${profile.name} | ${profile.role} | ${profile.location} | ${profile.shortProof}`

    try {
      await navigator.clipboard.writeText(proofBrief)
      setCopyState('Proof brief copied')
    } catch {
      setCopyState('Proof brief ready')
    }
  }

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#demos">
            Explore demo evidence
            <ArrowUpRight size={18} />
          </a>
          <button className="button button-secondary" type="button" onClick={copyProofBrief}>
            {copyState}
            <ClipboardCheck size={18} />
          </button>
        </div>
        <div className="hero-facts" aria-label="Profile facts">
          <span>
            <MapPin size={16} />
            {profile.location}
          </span>
          <span>
            <Gauge size={16} />
            95% initial triage target
          </span>
          <span>
            <CheckCircle2 size={16} />
            9 public Netlify demos
          </span>
        </div>
      </div>
      <div className="hero-visual" aria-label="Architectural AI security automation system map">
        <img src="/stitch-portfolio-board.svg" alt="" />
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section className="section section-tight" id="achievements" aria-labelledby="achievements-title">
      <SectionHeading
        id="achievements-title"
        title="Achievements built for inspection"
        body="The proof points are public-safe, recruiter-readable, and framed around operational outcomes."
      />
      <div className="achievement-grid">
        {achievements.map((achievement) => (
          <article className="metric-card" key={achievement.label}>
            <strong>{achievement.value}</strong>
            <span>{achievement.label}</span>
            <p>{achievement.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  const icons = [ShieldCheck, Code2, Workflow, Layers3]

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        title="Skills mapped to production work"
        body="Security operations depth, agentic AI architecture, and product verification live in one portfolio surface."
      />
      <div className="skill-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index] ?? Code2
          return (
            <article className="skill-card" key={group.title}>
              <div className="card-topline">
                <Icon size={22} />
                <h3>{group.title}</h3>
              </div>
              <p>{group.summary}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function DemoGallery() {
  const [activeFilter, setActiveFilter] = useState<DemoFilter>('All')

  const filteredDemos = useMemo(
    () => (activeFilter === 'All' ? demos : demos.filter((demo) => demo.category === activeFilter)),
    [activeFilter],
  )

  return (
    <section className="section demo-section" id="demos" aria-labelledby="demos-title">
      <div className="section-heading section-heading-row">
        <div>
          <h2 id="demos-title">Nine public Netlify demos</h2>
          <p>Each demo links to a live site and includes a purpose summary for fast recruiter triage.</p>
        </div>
        <a className="button button-secondary button-compact" href="#production-evidence">
          Evidence matrix
          <FileCheck2 size={17} />
        </a>
      </div>
      <div className="filter-bar" aria-label="Demo filters">
        {demoCategories.map((category) => (
          <button
            className={category === activeFilter ? 'filter-button active' : 'filter-button'}
            type="button"
            aria-pressed={category === activeFilter}
            onClick={() => setActiveFilter(category)}
            key={category}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="demo-grid" data-testid="demo-grid">
        {filteredDemos.map((demo) => (
          <DemoCard demo={demo} key={demo.url} />
        ))}
      </div>
    </section>
  )
}

function DemoCard({ demo }: { demo: DemoItem }) {
  const Icon = categoryIcons[demo.category]

  return (
    <article className="demo-card">
      <div className={`demo-visual demo-visual-${demo.accent}`} aria-label={accentLabels[demo.accent]}>
        <div className="demo-window-controls" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <Icon size={28} />
        <div className="demo-mini-grid" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="demo-card-copy">
        <span className="category-label">{demo.category}</span>
        <h3>{demo.title}</h3>
        <p>{demo.purpose}</p>
        <small>{demo.proof}</small>
      </div>
      <a className="demo-link" href={demo.url} target="_blank" rel="noreferrer" aria-label={`Open live demo: ${demo.title}`}>
        Open live demo
        <ExternalLink size={17} />
      </a>
    </article>
  )
}

function SystemsApproach() {
  return (
    <section className="section approach-section" id="approach" aria-labelledby="approach-title">
      <SectionHeading
        id="approach-title"
        title="Systems approach"
        body="The working style is architectural: constrain the problem, build a safe operating boundary, then verify the evidence."
      />
      <div className="approach-rail">
        {approachSteps.map((step, index) => (
          <article className="approach-step" key={step.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProductionEvidence() {
  const health = useHealth()

  return (
    <section className="section evidence-section" id="production-evidence" aria-labelledby="evidence-title">
      <div className="section-heading section-heading-row">
        <div>
          <h2 id="evidence-title">Production evidence</h2>
          <p>Built to make claims inspectable through code, functions, tests, docs, links, and headers.</p>
        </div>
        <HealthPanel health={health} />
      </div>
      <div className="evidence-layout">
        <div className="evidence-list">
          {productionEvidence.map((item) => (
            <div className="evidence-item" key={item}>
              <CheckCircle2 size={19} />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="provenance-panel">
          <h3>Data provenance</h3>
          <ul>
            {publicDataProvenance.map((entry) => (
              <li key={entry.item}>
                <strong>{entry.item}:</strong> {entry.publicSafety}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function HealthPanel({ health }: { health: ReturnType<typeof useHealth> }) {
  if (health.status === 'loading') {
    return (
      <div className="health-card" role="status" data-testid="api-health">
        <span className="status-dot status-dot-loading" />
        Checking API health
      </div>
    )
  }

  if (health.status === 'degraded') {
    return (
      <div className="health-card" role="status" data-testid="api-health">
        <span className="status-dot status-dot-degraded" />
        Local UI mode
      </div>
    )
  }

  return (
    <div className="health-card" role="status" data-testid="api-health">
      <span className="status-dot status-dot-live" />
      API live at {formatCentralTime(health.data.generatedAt)}
    </div>
  )
}

function ContactWorkflow() {
  const [payload, setPayload] = useState<ContactPayload>(initialContact)
  const [result, setResult] = useState<ContactResponse | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const validation = validateContactPayload(payload)
  const hasUserInput = Object.values(payload).some((value) => value.trim().length > 0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    const response = await submitContact(payload)
    setResult(response)
    setIsSubmitting(false)
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <SectionHeading
          id="contact-title"
          title="Contact workflow"
          body="A recruiter-ready intake path that asks only for the minimum context needed to route a professional conversation."
        />
        <div className="privacy-box">
          <h3>Public-safe boundary</h3>
          <p>This portfolio intentionally excludes sensitive personal, recruiter, compensation, API, and client details.</p>
          <div className="excluded-list" aria-label="Excluded sensitive content">
            {excludedPublicContent.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            value={payload.name}
            onChange={(event) => setPayload((current) => ({ ...current, name: event.target.value }))}
            placeholder="Recruiter or hiring manager"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={payload.email}
            onChange={(event) => setPayload((current) => ({ ...current, email: event.target.value }))}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Company or context
          <input
            name="company"
            autoComplete="organization"
            value={payload.company}
            onChange={(event) => setPayload((current) => ({ ...current, company: event.target.value }))}
            placeholder="Security automation role"
          />
        </label>
        <label>
          Message
          <textarea
            name="message"
            value={payload.message}
            onChange={(event) => setPayload((current) => ({ ...current, message: event.target.value }))}
            placeholder="Share the role, workflow, or demo you want to discuss."
            rows={5}
          />
        </label>
        <label className="honeypot" aria-hidden="true">
          Website
          <input
            name="website"
            tabIndex={-1}
            value={payload.website}
            onChange={(event) => setPayload((current) => ({ ...current, website: event.target.value }))}
          />
        </label>
        {hasUserInput && !validation.ok ? (
          <div className="form-errors" role="alert">
            {validation.errors.map((error) => (
              <span key={error}>{error}</span>
            ))}
          </div>
        ) : null}
        {result ? (
          <div className={result.ok ? 'form-status success' : 'form-status error'} role="status" data-testid="contact-status">
            {result.message}
            {result.reference ? <span>Reference: {result.reference}</span> : null}
          </div>
        ) : null}
        <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send message'}
          <Send size={18} />
        </button>
      </form>
    </section>
  )
}

function SectionHeading({ id, title, body }: { id: string; title: string; body: string }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      <p>{body}</p>
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>{profile.name}</span>
      <span>{profile.role}</span>
      <a href="#home">Back to top</a>
    </footer>
  )
}

function formatCentralTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(new Date(value))
}

export default App
