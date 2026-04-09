'use client'

import { useEffect, useState } from 'react'

export interface UseScriptReturn {
  isLoaded: boolean
  isError: boolean
  error: Error | null
}

export function useScript(src: string): UseScriptReturn {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isError, setIsError] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!src) return

    const existingScript = document.querySelector(`script[src="${src}"]`)
    if (existingScript) {
      if (existingScript.getAttribute('data-loaded') === 'true') {
        setIsLoaded(true)
        return
      }

      existingScript.addEventListener('load', () => setIsLoaded(true))
      existingScript.addEventListener('error', () => {
        setIsError(true)
        setError(new Error(`Failed to load script: ${src}`))
      })
      return
    }

    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.defer = true

    const handleLoad = () => {
      script.setAttribute('data-loaded', 'true')
      setIsLoaded(true)
    }

    const handleError = () => {
      setIsError(true)
      setError(new Error(`Failed to load script: ${src}`))
    }

    script.addEventListener('load', handleLoad)
    script.addEventListener('error', handleError)
    document.head.appendChild(script)

    return () => {
      script.removeEventListener('load', handleLoad)
      script.removeEventListener('error', handleError)
    }
  }, [src])

  return { isLoaded, isError, error }
}
