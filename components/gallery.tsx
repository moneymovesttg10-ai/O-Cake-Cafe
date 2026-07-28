'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type Shot = { src: string; alt: string; ratio: string }

const SHOTS: Shot[] = [
  { src: '/images/gallery-macro.png', alt: 'Macro close-up of a layered strawberry cream cake slice', ratio: 'aspect-4/5' },
  { src: '/images/gallery-interior.png', alt: 'Cozy cafe interior with warm pendant lighting and a glowing pastry case', ratio: 'aspect-3/2' },
  { src: '/images/experience-decorating.png', alt: 'Two people decorating a cake together at a cafe table', ratio: 'aspect-square' },
  { src: '/images/menu-matcha.png', alt: 'A matcha latte with latte art', ratio: 'aspect-3/2' },
  { src: '/images/gallery-counter.png', alt: 'A pastry box handed across the counter', ratio: 'aspect-4/5' },
  { src: '/images/menu-mochi.png', alt: 'An assortment of mochi and pastries', ratio: 'aspect-square' },
]

export function Gallery() {
  const [active, setActive] = useState<Shot | null>(null)

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  return (
    <section id="gallery" className="bg-beige py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
              Inside the Cafe
            </p>
          </Reveal>
          <Reveal delay={80} className="md:col-span-9">
            <h2 className="font-serif text-4xl font-medium leading-[1.02] tracking-tightest text-balance text-ink sm:text-5xl md:text-6xl">
              A room you stumble into and fall for.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {SHOTS.map((shot, i) => (
            <Reveal key={shot.src} delay={(i % 3) * 90} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(shot)}
                className={cn(
                  'group relative block w-full overflow-hidden rounded-2xl',
                  shot.ratio,
                )}
                aria-label={`View image: ${shot.alt}`}
              >
                <Image
                  src={shot.src || '/placeholder.svg'}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-espresso/0 transition-colors duration-300 group-hover:bg-espresso/15" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-5 top-5 rounded-full bg-cream/10 p-2 text-cream transition-colors hover:bg-cream/20"
            aria-label="Close image"
          >
            <X className="size-6" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={active.src || '/placeholder.svg'} alt={active.alt} fill className="object-contain" />
          </div>
        </div>
      )}
    </section>
  )
}
