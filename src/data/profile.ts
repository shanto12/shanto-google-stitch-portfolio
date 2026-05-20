import type { Achievement, SkillGroup } from '../lib/types'

export const profile = {
  name: 'Shanto Mathew',
  location: 'Dallas-Fort Worth',
  role: 'Senior AI Security Automation Engineer and Agentic AI Builder',
  summary:
    'I design security automation and agentic AI systems that turn messy operational work into governed, testable workflows recruiters can inspect.',
  shortProof:
    '50+ SOAR playbooks, up to 70% reduction in repetitive response paths, a 95% initial triage target, and 9 public Netlify demos.',
}

export const achievements: Achievement[] = [
  {
    value: '50+',
    label: 'SOAR playbooks',
    detail: 'Built and maintained automation paths for repeatable security operations work.',
  },
  {
    value: '70%',
    label: 'repetitive-path reduction',
    detail: 'Reduced repetitive response paths by up to 70% through playbook engineering and workflow design.',
  },
  {
    value: '95%',
    label: 'initial triage target',
    detail: 'Designed triage flows around a 95% initial routing target with analyst review boundaries.',
  },
  {
    value: '9',
    label: 'public Netlify demos',
    detail: 'Published browser-verifiable demos spanning security AI, voice AI, revenue ops, and experience design.',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Security Automation',
    summary: 'SOAR and incident-response systems built around auditability and analyst trust.',
    items: ['Cortex XSOAR/XSIAM', 'Splunk SOAR', 'playbook engineering', 'incident response'],
  },
  {
    title: 'Integration Engineering',
    summary: 'Practical glue code for tools, APIs, enrichment, and evidence capture.',
    items: ['Python', 'REST/JSON APIs', 'Netlify Functions', 'CSP/security headers'],
  },
  {
    title: 'Agentic AI Systems',
    summary: 'AI workflows constrained by provenance, human review, and measurable outcomes.',
    items: ['agentic AI', 'RAG', 'MCP tooling', 'workflow orchestration'],
  },
  {
    title: 'Product Verification',
    summary: 'Frontend and release evidence that hiring teams can click, test, and inspect.',
    items: ['React', 'TypeScript', 'Playwright', 'Vitest'],
  },
]

export const approachSteps = [
  {
    title: 'Discover',
    body: 'Start with the operational decision, not the model. Define what a responder, recruiter, or buyer needs to trust.',
  },
  {
    title: 'Constrain',
    body: 'Separate private data from public proof, lock down inputs, and make failure modes visible before adding automation.',
  },
  {
    title: 'Automate',
    body: 'Build small workflows with explicit API boundaries, deterministic fallbacks, and human-in-the-loop checkpoints.',
  },
  {
    title: 'Verify',
    body: 'Ship tests, production evidence, security headers, and a contactable workflow instead of relying on screenshots.',
  },
]

export const productionEvidence = [
  'Deployed demo links are first-class content, not footnotes.',
  'The portfolio includes /api/health and /api/contact Netlify Functions.',
  'Release scripts separate local verification, release verification, production e2e, and production audit.',
  'Docs preserve design source, architecture, data provenance, threat model, and test evidence.',
]

export const excludedPublicContent = [
  'phone number',
  'exact address',
  'DOB',
  'identity documents',
  'private recruiter details',
  'compensation',
  'API keys',
  'client-sensitive details',
]
