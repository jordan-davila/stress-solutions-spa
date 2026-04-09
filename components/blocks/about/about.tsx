import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@ui/components'

const STATS = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    value: '12K+',
    label: 'Satisfied Clients',
    offset: 'pt-0',
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    value: '10+',
    label: 'Years of Service',
    offset: 'pt-16',
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    value: '4.97',
    label: 'Average Rating',
    offset: 'pt-32',
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    value: '12',
    label: 'Unique Therapies',
    offset: 'pt-48',
  },
]

export function About() {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col gap-5">
          {/* Top: 2-column grid — heading left, image right */}
          <div className="grid grid-cols-1 gap-10 desktop:grid-cols-2 desktop:gap-5">
            {/* LEFT: heading + description + CTA */}
            <div className="flex flex-col items-start gap-7">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3">
                  <p className="text-eyebrow font-medium tracking-[0.02em] uppercase">
                    Our Essence
                  </p>
                  <h2 className="max-w-[440px] text-h2">
                    <span className="font-display">
                      The Story Behind{' '}
                    </span>
                    <span className="font-serif italic">
                      Your Serenity
                    </span>
                  </h2>
                </div>
                <p className="max-w-[320px] text-body-md text-brown-70">
                  Opalya is your sanctuary. We provide expert treatments in a peaceful environment,
                  guiding you to relaxation.
                </p>
              </div>

              <Button asChild variant="brown">
                <Link href="/about">About Opalya</Link>
              </Button>
            </div>

            {/* RIGHT: image with decorative circles behind */}
            <div className="flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                {/* Large background circle */}
                <div className="aspect-square w-[340px] rounded-full border border-brown-15 bg-brown-5 desktop:w-[440px]" />

                {/* Small offset circle (bottom-right) */}
                <div className="absolute -right-8 -bottom-8 aspect-square w-[180px] rounded-full border border-brown-25 desktop:w-[240px]" />

                {/* Decorative star shape (top-left) */}
                <div className="absolute top-0 left-0 flex h-16 w-16 items-center justify-center text-brown-15 desktop:h-32 desktop:w-32">
                  <svg width="100%" height="100%" viewBox="0 0 122 128" fill="none">
                    <path
                      d="M70.118 34.794L70.319 35.526L70.912 35.053L97.577 13.748L85.557 45.691L85.289 46.402L86.047 46.367L120.141 44.806L91.64 63.582L91.007 64L91.64 64.418L120.141 83.193L86.047 81.633L85.289 81.598L85.557 82.308L97.577 114.251L70.912 92.947L70.319 92.474L70.118 93.206L61.067 126.114L52.017 93.206L51.816 92.474L51.223 92.947L24.557 114.251L36.579 82.308L36.847 81.598L36.088 81.633L1.993 83.193L30.495 64.418L31.129 64L30.495 63.582L1.993 44.806L36.088 46.367L36.847 46.402L36.579 45.691L24.557 13.748L51.223 35.053L51.816 35.526L52.017 34.794L61.067 1.885L70.118 34.794Z"
                      stroke="currentColor"
                      strokeOpacity="0.25"
                    />
                  </svg>
                </div>

                {/* Image (absolute, centered on the circle) */}
                <div className="absolute z-10 w-[200px] overflow-hidden rounded-xl border border-brown-15 desktop:w-[288px]">
                  <Image
                    src="https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68bff552f5dfce2aa59e9459_pexels-koolshooters-6628612.avif"
                    alt="Massage therapist massaging a person's back"
                    width={576}
                    height={864}
                    sizes="288px"
                    className="aspect-[2/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: value blocks — 4-column staircase grid */}
          <div className="grid grid-cols-2 gap-5 desktop:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className={`flex flex-col ${stat.offset}`}>
                <div className="relative flex aspect-square w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-m border border-brown-15 bg-brown-5 p-6 text-center">
                  {/* Top accent line */}
                  <div className="absolute inset-x-0 top-0 h-0.5 bg-brown" />

                  <span className="text-brown-50">{stat.icon}</span>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-serif text-display-lg italic">
                      {stat.value}
                    </span>
                    <span className="text-body-sm font-medium">{stat.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
