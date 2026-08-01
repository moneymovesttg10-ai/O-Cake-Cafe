'use client'

import { useEffect, useState } from 'react'
import { Phone, MapPin } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { cn } from '@/lib/utils'

const LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Visit', href: '#visit' },
]

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=1005+Race+St+Philadelphia+PA+19107'

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-cream/90 backdrop-blur-md border-b border-border shadow-[0_1px_20px_rgba(42,32,25,0.05)]'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 md:h-16 md:px-8">
        <a
          href="#top"
          className="relative z-10 flex h-full shrink-0 items-center"
          aria-label="O Cake Cafe — back to top"
        >
          <BrandLogo size="nav" priority />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'group relative text-sm font-medium transition-colors duration-300',
                scrolled
                  ? 'text-ink/80 hover:text-ink'
                  : 'text-ivory/85 hover:text-ivory',
              )}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="tel:+19178606869"
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300',
              scrolled
                ? 'border-border bg-cream/70 text-ink hover:border-gold hover:text-gold'
                : 'border-ivory/35 bg-ivory/10 text-ivory backdrop-blur-sm hover:border-ivory/60 hover:bg-ivory/15',
            )}
            aria-label="Call O Cake Cafe"
          >
            <Phone className="size-4" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
              scrolled
                ? 'bg-espresso text-cream hover:bg-ink'
                : 'bg-ivory text-espresso hover:bg-ivory/90',
            )}
          >
            <MapPin className="size-4" />
            <span className="hidden sm:inline">Directions</span>
          </a>
        </div>
      </nav>
    </header>
  )
}
