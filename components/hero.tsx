'use client'

import { ArrowRight } from 'lucide-react'
import { SafeImage } from '@/components/safe-image'
import { mediaSrc } from '@/lib/media'
import media from '@/public/client-media/config.json'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <SafeImage
          src={mediaSrc(media.hero)}
          alt="A slice of airy Hokkaido cheesecake being lifted, lit by soft window light"
          fill
          priority
          sizes="100vw"
          className="ken-burns object-cover"
        />
        {/* Focused gradient — keeps type legible while letting the photo dominate */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-espresso/20" />
        <div className="absolute inset-0 bg-gradient-to-br from-espresso/35 via-transparent to-transparent" />
      </div>

      {/* Top eyebrow, floated apart from the headline for editorial rhythm */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 md:top-28">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <p
            className="reveal is-visible text-[11px] font-medium uppercase tracking-label text-ivory/85"
            style={{ animationDelay: '100ms' }}
          >
            Chinatown · Philadelphia · Daily Treats Made Fresh
          </p>
        </div>
      </div>

      {/* Headline block */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 md:px-8 md:pb-32">
        <div className="max-w-4xl">
          <h1
            className="reveal is-visible font-serif text-[3.25rem] font-medium leading-[0.85] tracking-tightest text-balance text-ivory sm:text-7xl md:text-8xl lg:text-[8.5rem]"
            style={{ animationDelay: '250ms' }}
          >
            Crafted to Be Shared.
            <br />
            Painted to Be Remembered.
          </h1>
          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-9">
            <p
              className="reveal is-visible max-w-md font-accent text-xl italic leading-relaxed text-ivory/90 md:text-2xl"
              style={{ animationDelay: '450ms' }}
            >
              From signature painted cakes to handcrafted drinks, every creation at O Cake Cafe is made to turn sweet moments into lasting memories.
            </p>
            <a
              href="#menu"
              className="reveal is-visible group inline-flex shrink-0 items-center gap-3 text-sm font-medium uppercase tracking-label text-ivory"
              style={{ animationDelay: '650ms' }}
            >
              Explore the Menu
              <span className="flex size-11 items-center justify-center rounded-full border border-ivory/40 transition-colors duration-300 group-hover:border-ivory group-hover:bg-ivory/10">
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Hours strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-ivory/15 bg-espresso/30 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 px-5 py-3 text-center text-[11px] font-medium uppercase tracking-label text-ivory/85 md:justify-between md:px-8">
          <span>Open Daily · 10:30 AM – 9:00 PM</span>
          <span className="hidden md:inline">1005 Race St, Philadelphia</span>
          <span>Most treats $1–10</span>
        </div>
      </div>
    </section>
  )
}
