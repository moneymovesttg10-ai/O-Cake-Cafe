'use client'

import { useEffect, useState } from 'react'
import { Phone, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=1005+Race+St+Philadelphia+PA+19107'

export function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-50 border-t border-border bg-ivory/95 backdrop-blur-md transition-transform duration-300 lg:hidden',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <div className="flex items-center gap-3 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a
          href="tel:+19178606869"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/20 py-3 text-sm font-semibold text-ink"
        >
          <Phone className="size-4" />
          Call
        </a>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso py-3 text-sm font-semibold text-ivory"
        >
          <MapPin className="size-4" />
          Directions
        </a>
      </div>
    </div>
  )
}
