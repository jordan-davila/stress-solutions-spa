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
                <Link
                  href="/treatments"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Treatments</span>
                </Link>
                <Link
                  href="/about"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">About</span>
                </Link>
                <Link
                  href="/"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Packages</span>
                </Link>
                <Link
                  href="/"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Contact</span>
                </Link>
              </div>
            </div>

            {/* Column 2 — Services */}
            <div className="flex flex-col gap-3">
              <div className="text-body-sm font-medium uppercase">Services</div>
              <div className="flex flex-col gap-0.5">
                <Link
                  href="/"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Body Treatments</span>
                </Link>
                <Link
                  href="/"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Massages</span>
                </Link>
                <Link
                  href="/"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Facials</span>
                </Link>
                <Link
                  href="/"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <span className="font-display text-body-xl leading-tight">Waxing</span>
                </Link>
              </div>
            </div>

            {/* Column 3 — Information (with icons) */}
            <div className="flex flex-col gap-3">
              <div className="text-body-sm font-medium uppercase">Information</div>
              <div className="flex flex-col gap-0.5">
                <a
                  href="https://www.google.com/maps/search/916+Somerset+St+Watchung+NJ+07069"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <MapPin className="mt-1 shrink-0" />
                  <span className="font-display text-body-xl leading-tight">
                    916 Somerset St 2nd flr,
                    <br />
                    Watchung, NJ 07069
                  </span>
                </a>
                <a
                  href="tel:+19087545999"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <Phone className="mt-1 shrink-0" />
                  <span className="font-display text-body-xl leading-tight">+1 908 754 5999</span>
                </a>
                <a
                  href="mailto:bookingssolutionsspa@gmail.com"
                  className="flex items-start gap-2 py-1 text-accent transition-colors hover:text-accent-muted"
                >
                  <Envelope className="mt-1 shrink-0" />
                  <span className="font-display text-body-xl leading-tight">
                    bookingssolutionsspa@gmail.com
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer bottom — logo + legal links */}
          <div className="flex flex-col gap-6">
            {/* Large logo */}
            <div className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-background">
              Stress Solutions Spa.
            </div>

            {/* Legal row */}
            <div className="flex flex-col items-start justify-between gap-4 desktop:flex-row desktop:items-center">
              <div className="flex items-center gap-8">
                <Link
                  href="/"
                  className="text-eyebrow font-medium tracking-[0.02em] uppercase transition-colors hover:text-accent"
                >
                  Licenses
                </Link>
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
