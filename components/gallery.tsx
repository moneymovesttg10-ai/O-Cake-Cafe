'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SafeImage } from '@/components/safe-image'
import VerticalThumbnailAutostartSlider, {
  type VerticalSliderImage,
} from '@/components/ui/vertical-thumbnail-autostart-slider'
import { mediaSrc, PLACEHOLDER_IMAGE } from '@/lib/media'
import media from '@/public/client-media/config.json'

const SHOTS: VerticalSliderImage[] = (media.gallery ?? [])
  .map((src) => mediaSrc(src))
  .filter((src) => src !== PLACEHOLDER_IMAGE)
  .map((src, i) => ({
    src,
    alt: `O Cake Cafe moment ${i + 1}`,
  }))

export function Gallery() {
  const [active, setActive] = useState<VerticalSliderImage | null>(null)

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
              Experiences that are both delicious and memorable!
            </h2>
          </Reveal>
        </div>

        <Reveal delay={140} className="mt-14">
          <VerticalThumbnailAutostartSlider
            images={SHOTS}
            onImageClick={(image) => setActive(image)}
          />
        </Reveal>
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
            <SafeImage
              src={active.src}
              alt={active.alt}
              fill
              unoptimized={true}
              referrerPolicy="no-referrer"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}
