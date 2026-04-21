'use client'

import { cn } from '@/services/utils'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Cart } from '@ui/components'

const leftLinks = [
  { label: 'Packages', href: '/' },
  { label: 'Treatments', href: '/treatments' },
]

const rightLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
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
          className={cn(
            'relative flex h-[64px] items-center justify-between gap-8 px-6 transition-all duration-300',
            scrolled
              ? 'rounded-full border-[1.5px] border-border bg-accent shadow-lg'
              : 'border-[1.5px] border-transparent bg-transparent'
          )}
        >
          {/* Left nav items */}
          <div className="hidden items-center gap-10 desktop:flex">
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

          {/* Logo — absolute centered, oversized circle */}
          <Link
            href="/"
            className={cn(
              'mx-10 flex items-center justify-center text-primary transition-all duration-700',
              scrolled ? 'size-18' : 'size-26'
            )}
            aria-label="Stress Solutions Spa"
          >
            <div
              className="h-full w-full bg-current"
              style={{
                maskImage: 'url(/images/logo.webp)',
                maskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskImage: 'url(/images/logo.webp)',
                WebkitMaskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
              }}
            />
          </Link>

          {/* Right nav items */}
          <div className="hidden items-center gap-10 desktop:flex">
            {rightLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-body-sm font-medium tracking-[0.02em] text-primary uppercase transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
            {/* Cart Icon */}
            <button className="text-primary transition-opacity hover:opacity-70" aria-label="Cart">
              <Cart className="size-5" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
