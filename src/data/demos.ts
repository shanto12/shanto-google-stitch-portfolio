import type { DemoCategory, DemoItem } from '../lib/types'

export const demoCategories: Array<'All' | DemoCategory> = [
  'All',
  'Security Automation',
  'Voice AI',
  'Revenue AI',
  'Experience AI',
]

export const demos: DemoItem[] = [
  {
    title: 'Security Ops Playbook Analyzer',
    url: 'https://security-ops-playbook-analyzer.netlify.app/',
    category: 'Security Automation',
    purpose: 'Reviews security playbook structure, evidence quality, and response readiness for SOC teams.',
    proof: 'Shows how automation design can stay explainable, testable, and analyst-friendly.',
    accent: 'blue',
  },
  {
    title: 'Grok Medical Frontdesk',
    url: 'https://grok-medical-frontdesk.netlify.app/',
    category: 'Voice AI',
    purpose: 'Demonstrates a front-desk voice workflow with intake discipline and service handoff clarity.',
    proof: 'Highlights conversational triage patterns without exposing medical or private patient data.',
    accent: 'green',
  },
  {
    title: 'Grok Experience Navigator',
    url: 'https://grok-experience-navigator.netlify.app/',
    category: 'Experience AI',
    purpose: 'Guides visitors through an AI-powered product exploration path with clear decision points.',
    proof: 'Connects agentic UI design to a recruiter-visible, browser-testable interaction flow.',
    accent: 'yellow',
  },
  {
    title: 'Nocturne AI Hotel',
    url: 'https://nocturne-ai-hotel.netlify.app/',
    category: 'Experience AI',
    purpose: 'Presents a hospitality concierge surface for guest requests, upsells, and service routing.',
    proof: 'Shows product polish, scenario design, and operational handoff thinking.',
    accent: 'gray',
  },
  {
    title: 'Y22 AI Sales Roleplay',
    url: 'https://y22-ai-sales-roleplay.netlify.app/',
    category: 'Revenue AI',
    purpose: 'Runs a sales-practice experience for objection handling and coaching loops.',
    proof: 'Turns AI interaction design into measurable enablement behavior.',
    accent: 'red',
  },
  {
    title: 'ElevenLabs Forward Deployed Engineer',
    url: 'https://elevenlabs-forward-deployed-engineer.netlify.app/',
    category: 'Voice AI',
    purpose: 'Frames a voice AI launch console for evaluating readiness, demos, and implementation risk.',
    proof: 'Demonstrates voice system judgment across product, launch, and engineering evidence.',
    accent: 'blue',
  },
  {
    title: 'Vapi Pilot Command Center',
    url: 'https://vapi-pilot-command-center.netlify.app/',
    category: 'Voice AI',
    purpose: 'Models a command center for piloting voice agents and tracking operational readiness.',
    proof: 'Shows how AI voice workflows can be governed before they reach production.',
    accent: 'green',
  },
  {
    title: 'GP Agentic Revenue Ops',
    url: 'https://gp-agentic-revenue-ops.netlify.app/',
    category: 'Revenue AI',
    purpose: 'Explores agentic revenue operations workflows for prioritization, follow-up, and proof tracking.',
    proof: 'Maps agent output to business context instead of leaving it as unstructured chat.',
    accent: 'yellow',
  },
  {
    title: 'Flux Atlas Demo',
    url: 'https://flux-atlas-demo.netlify.app/',
    category: 'Experience AI',
    purpose: 'Presents a visual AI systems atlas for navigating signals, workflows, and generated artifacts.',
    proof: 'Demonstrates design range and browser-native interaction beyond static portfolio pages.',
    accent: 'red',
  },
]
