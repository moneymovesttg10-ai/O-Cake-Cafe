'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { PLACEHOLDER_IMAGE } from '@/lib/media'

type Quote = { quote: string; name: string; detail: string; avatar: string }

const QUOTES: Quote[] = [
  {
    quote:
      'We stumbled on it by accident and ended up staying two hours. The cheesecake is impossibly light, and the staff felt like old friends by the time we left.',
    name: 'Mia L.',
    detail: 'Found it on a walk through Chinatown',
    avatar: PLACEHOLDER_IMAGE,
  },
  {
    quote:
      'Cute, cozy, and unbelievably reasonable. My daughter decorated her own little cake and hasn’t stopped talking about it since.',
    name: 'David R.',
    detail: 'Saturday afternoon with family',
    avatar: PLACEHOLDER_IMAGE,
  },
  {
    quote:
      'A genuine hidden gem. The matcha is the real thing, and the soy pudding tastes like something my grandmother would make. I go every week now.',
    name: 'Kevin T.',
    detail: 'Regular since last spring',
    avatar: PLACEHOLDER_IMAGE,
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [avatarFailed, setAvatarFailed] = useState(false)
  const next = useCallback(() => setIndex((i) => (i + 1) % QUOTES.length), [])

  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  useEffect(() => {
    setAvatarFailed(false)
  }, [index])

  const active = QUOTES[index]
  const avatarSrc =
    avatarFailed || !active?.avatar ? PLACEHOLDER_IMAGE : active.avatar

  return (
    <section className="bg-background py-28 md:py-40">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <p className="mb-10 text-[11px] font-medium uppercase tracking-label text-mocha">
          From the Neighborhood
        </p>

        <blockquote
          key={index}
          className="reveal is-visible font-serif text-3xl font-medium leading-[1.12] tracking-tightest text-balance text-ink sm:text-4xl md:text-[3.25rem]"
        >
          <span className="text-gold">&ldquo;</span>
          {active?.quote || ''}
          <span className="text-gold">&rdquo;</span>
        </blockquote>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative size-12 overflow-hidden rounded-full">
              <Image
                src={avatarSrc || PLACEHOLDER_IMAGE}
                alt={active?.name || 'Customer'}
                fill
                unoptimized
                referrerPolicy="no-referrer"
                className="object-cover"
                onError={() => setAvatarFailed(true)}
              />
            </div>
            <div>
              <p className="font-semibold text-ink">{active?.name || 'Customer'}</p>
              <p className="text-sm text-brown">{active?.detail || ''}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {QUOTES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  i === index ? 'w-8 bg-gold' : 'w-2 bg-mocha/30 hover:bg-mocha/50',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
