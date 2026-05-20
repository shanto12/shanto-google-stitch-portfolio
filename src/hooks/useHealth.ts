import { useEffect, useState } from 'react'
import type { HealthPayload } from '../lib/types'

type HealthState =
  | { status: 'loading'; data: null }
  | { status: 'live'; data: HealthPayload }
  | { status: 'degraded'; data: null }

export function useHealth() {
  const [health, setHealth] = useState<HealthState>({ status: 'loading', data: null })

  useEffect(() => {
    const controller = new AbortController()

    async function loadHealth() {
      try {
        const response = await fetch('/api/health', {
          headers: { accept: 'application/json' },
          signal: controller.signal,
        })

        if (!response.ok) {
          setHealth({ status: 'degraded', data: null })
          return
        }

        const data = (await response.json()) as HealthPayload
        setHealth({ status: 'live', data })
      } catch {
        if (!controller.signal.aborted) {
          setHealth({ status: 'degraded', data: null })
        }
      }
    }

    void loadHealth()
    return () => controller.abort()
  }, [])

  return health
}
