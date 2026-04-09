'use client'

import { useEffect, useState } from 'react'

export function useIsMobile() {
  const [isMatched, setIsMatched] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 64rem)').matches : false
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 64rem)')
    const updateMatch = () => setIsMatched(mediaQuery.matches)

    updateMatch()

    mediaQuery.addEventListener('change', updateMatch)
    return () => mediaQuery.removeEventListener('change', updateMatch)
  }, [])

  return !isMatched
}
