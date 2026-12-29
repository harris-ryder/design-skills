import { useEffect, useState } from 'react'
import type { Section } from '../types'

function readSection(): Section {
  return window.location.hash === '#/artifacts' ? 'artifacts' : 'posts'
}

export function useSection(): Section {
  const [section, setSection] = useState<Section>(readSection)

  useEffect(() => {
    function onHashChange() {
      // In-page anchors such as the skip link (#main) are not section changes.
      const { hash } = window.location
      if (hash === '' || hash.startsWith('#/')) setSection(readSection())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return section
}
