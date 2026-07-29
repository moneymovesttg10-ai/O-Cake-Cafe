import { Clock, MapPin, Phone, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SafeImage } from '@/components/safe-image'
import { mediaSrc } from '@/lib/media'
import media from '@/public/client-media/config.json'

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=1005+Race+St+Philadelphia+PA+19107'
const MAP_EMBED =
  'https://www.google.com/maps?q=1005+Race+St+Philadelphia+PA+19107&output=embed'

export function Visit() {
  return (
    <section id="visit" className="bg-background py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-stretch gap-10 md:grid-cols-2 md:gap-14">
          {/* Info */}
          <Reveal className="flex flex-col justify-center">
            <p className="mb-5 text-[11px] font-medium uppercase tracking-label text-mocha">
              Visit Us
            </p>
            <h2 className="font-serif text-4xl font-medium leading-[1.02] tracking-tightest text-balance text-ink sm:text-5xl md:text-6xl">
              Ten minutes into Chinatown. A lifetime of remembering it.
            </h2>

            <ul className="mt-10 space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-ink">Find us</p>
                  <p className="text-brown">1005 Race St, Philadelphia, PA 19107</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-ink">Hours</p>
                  <p className="text-brown">Open every day · 10:30 AM – 9:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-ink">Call ahead</p>
                  <a href="tel:+19178606869" className="text-brown underline-offset-4 hover:text-gold hover:underline">
                    (917) 860-6869
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-4 text-sm font-semibold text-ivory transition-transform duration-200 hover:scale-[1.03]"
              >
                Get Directions
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+19178606869"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/25 px-8 py-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <Phone className="size-4" />
                Call the Cafe
              </a>
            </div>
          </Reveal>

          {/* Map + storefront */}
          <Reveal delay={150} className="flex flex-col gap-5">
            <div className="relative aspect-3/2 overflow-hidden rounded-3xl">
              <SafeImage
                src={mediaSrc(media.storefront)}
                alt="The warm, glowing storefront of O Cake Cafe at dusk in Chinatown"
                fill
                sizes="(min-width: 768px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Map to O Cake Cafe at 1005 Race St, Philadelphia"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.2]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
