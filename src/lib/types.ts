import type { LucideIcon } from 'lucide-react'

export type DemoCategory = 'Security Automation' | 'Voice AI' | 'Revenue AI' | 'Experience AI'

export type IconComponent = LucideIcon

export interface DemoItem {
  title: string
  url: string
  category: DemoCategory
  purpose: string
  proof: string
  accent: 'blue' | 'green' | 'yellow' | 'red' | 'gray'
}

export interface SkillGroup {
  title: string
  summary: string
  items: string[]
}

export interface Achievement {
  value: string
  label: string
  detail: string
}

export interface HealthPayload {
  ok: boolean
  app: string
  mode: 'static-portfolio'
  version: string
  generatedAt: string
  timezone: 'America/Chicago'
  capabilities: Array<{
    name: string
    status: 'live' | 'static' | 'degraded'
    detail: string
  }>
}

export interface ContactPayload {
  name: string
  email: string
  company: string
  message: string
  website?: string
}

export interface ContactResponse {
  ok: boolean
  status: 'accepted' | 'validated-local' | 'rejected'
  message: string
  reference?: string
  errors?: string[]
}
