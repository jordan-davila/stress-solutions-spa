'use client'

import { useEffect, useState } from 'react'

export function useReducedMotion(enabled = true) {
  const [prefers, setPrefers] = useState(false)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = (e: MediaQueryListEvent) => setPrefers(e.matches)

    setPrefers(media.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [enabled])

  return prefers
}
