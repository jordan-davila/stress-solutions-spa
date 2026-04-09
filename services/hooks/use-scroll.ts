'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Attaches GSAP + ScrollTrigger animations to a DOM element
 * with automatic cleanup on unmount via `gsap.context`.
 */
export function useScroll({
  enabled = true,
  setup,
}: {
  enabled?: boolean
  setup: (el: HTMLElement) => void | (() => void)
}) {
  const ref = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    if (!enabled || !ref.current) return

    const ctx = gsap.context(() => {
      const el = ref.current as HTMLElement
      const cleanup = setup(el)
      return () => {
        if (typeof cleanup === 'function') cleanup()
      }
    }, ref)

    return () => ctx.revert()
  }, [enabled, setup])

  return ref
}
