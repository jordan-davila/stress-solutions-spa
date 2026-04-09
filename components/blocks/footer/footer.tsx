import Link from 'next/link'
import { Envelope, MapPin, Phone } from '@ui/components'

export function Footer() {
  return (
    <footer className="bg-primary py-16 text-background">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col gap-40">
          {/* 3-column grid (matching original: Menu, Treatments, Information) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 desktop:grid-cols-4">
            {/* Column 1 — Menu */}
            <div className="flex flex-col gap-3">
              <div className="text-body-sm font-medium uppercase">Menu</div>
              <div className="flex flex-col gap-0.5">
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">Treatments</span>
                </Link>
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">Pricing</span>
                </Link>
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">About</span>
                </Link>
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">Contact</span>
                </Link>
              </div>
            </div>

            {/* Column 2 — Treatments */}
            <div className="flex flex-col gap-3">
              <div className="text-body-sm font-medium uppercase">Treatments</div>
              <div className="flex flex-col gap-0.5">
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">Massage Therapies</span>
                </Link>
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">Body Treatments</span>
                </Link>
                <Link href="/" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <span className="font-display text-body-xl leading-tight">Facial Treatments</span>
                </Link>
              </div>
            </div>

            {/* Column 3 — Information (with icons) */}
            <div className="flex flex-col gap-3">
              <div className="text-body-sm font-medium uppercase">Information</div>
              <div className="flex flex-col gap-0.5">
                <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <MapPin className="mt-1 shrink-0" />
                  <span className="font-display text-body-xl leading-tight">
                    165 N Front St,<br />Columbus, OH
                  </span>
                </a>
                <a href="tel:+16145550199" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <Phone className="mt-1 shrink-0" />
                  <span className="font-display text-body-xl leading-tight">+1 (614) 555-0199</span>
                </a>
                <a href="mailto:info@opalya.com?subject=Hello!" className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted">
                  <Envelope className="mt-1 shrink-0" />
                  <span className="font-display text-body-xl leading-tight">info@opalya.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer bottom — logo + legal links */}
          <div className="flex flex-col gap-6">
            {/* Large logo */}
            <div className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-background">
              Opalya.
            </div>

            {/* Legal row */}
            <div className="flex flex-col items-start justify-between gap-4 desktop:flex-row desktop:items-center">
              <div className="flex items-center gap-8">
                <Link href="/" className="text-eyebrow font-medium tracking-[0.02em] uppercase transition-colors hover:text-accent">
                  Licenses
                </Link>
                <a href="https://webflow.com/templates/designers/nutsdev" target="_blank" rel="noopener noreferrer" className="text-eyebrow font-medium tracking-[0.02em] uppercase transition-colors hover:text-accent">
                  Our Templates
                </a>
                <a href="https://www.nutsdev.com/" target="_blank" rel="noopener noreferrer" className="text-eyebrow font-medium tracking-[0.02em] uppercase transition-colors hover:text-accent">
                  NutsDev
                </a>
              </div>
              <div className="text-eyebrow font-medium tracking-[0.02em] uppercase">
                &copy; 2025, All Rights Reserved
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
