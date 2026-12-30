import { useEffect, useState } from 'react'

/** Sections reachable from the nav; only one is displayed at a time. */
export const SECTIONS = [
  'intro',
  'projects',
  'experience',
  'soft',
  'contact',
] as const

export type SectionId = (typeof SECTIONS)[number]

const DEFAULT_SECTION: SectionId = 'intro'

function sectionFromHash(): SectionId | null {
  const id = window.location.hash.slice(1)
  return (SECTIONS as readonly string[]).includes(id) ? (id as SectionId) : null
}

/**
 * The section currently displayed, driven by the URL hash so nav links,
 * the back button and shared links all work.
 */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>(() => sectionFromHash() ?? DEFAULT_SECTION)

  useEffect(() => {
    const onHashChange = () => {
      const next = sectionFromHash()
      if (next) setActive(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return active
}
