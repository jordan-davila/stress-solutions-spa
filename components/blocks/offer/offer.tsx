import Image from 'next/image'
import { Button } from '@ui/components'

export function Offer() {
  return (
    <section className="relative overflow-hidden py-40">
      {/* Background image — full bleed, no border-radius */}
      <Image
        src="https://cdn.prod.website-files.com/68bef43c80133ee28644052d/68c02995eb9eedda15824706_pexels-koolshooters-6628693.avif"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />

      {/* Content wrapper */}
      <div className="relative z-10 mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col items-center">
          {/* Pill-shaped white card */}
          <div className="flex w-full max-w-[600px] flex-col items-center gap-7 rounded-max bg-background px-8 py-16 text-center">
            <p className="text-eyebrow font-medium tracking-[0.02em] uppercase">Limited Time</p>

            <div className="flex flex-col items-center gap-5">
              <h2 className="text-h2">
                <span className="font-display">Your Wellness </span>
                <span className="font-serif italic">Awaits</span>
              </h2>
              <p className="max-w-[448px] text-body-lg">Book today and receive a complimentary aromatherapy upgrade with any massage.</p>
            </div>

            <Button asChild variant="brown">
              <a href="#">Book Now</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
