'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const leftLinks = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'Pricing', href: '/' },
]

const rightLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex flex-col pt-5">
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-primary" />

      {/* Outer centering wrapper */}
      <div className="flex justify-center px-container-padding">
        {/* Floating pill nav */}
        <nav
          className={[
            'flex w-full max-w-[680px] items-center justify-between gap-8 px-6 py-4 transition-all duration-300',
            scrolled
              ? 'rounded-full border-[1.5px] border-border bg-accent shadow-lg'
              : 'border-[1.5px] border-transparent bg-transparent',
          ].join(' ')}
        >
          {/* Left nav items */}
          <div className="hidden items-center gap-8 desktop:flex">
            {leftLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-body-sm font-medium tracking-[0.02em] text-primary uppercase transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link href="/" className="font-display text-[24px] text-primary">
            Opalya.
          </Link>

          {/* Right nav items */}
          <div className="hidden items-center gap-8 desktop:flex">
            {rightLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-body-sm font-medium tracking-[0.02em] text-primary uppercase transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
