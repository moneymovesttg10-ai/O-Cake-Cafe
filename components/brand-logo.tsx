import Image from 'next/image'
import { cn } from '@/lib/utils'

/** Intrinsic logo dimensions (986×323) — used only for aspect ratio, not display size. */
const LOGO_SRC = '/o-cake-logo.png'
const LOGO_WIDTH = 986
const LOGO_HEIGHT = 323

/**
 * Locked display heights so the logo always fits its chrome.
 * Nav bar is h-14 / md:h-16 — keep well under that with padding room.
 */
const SIZE = {
  nav: 'h-8 md:h-9',
  footer: 'h-10 md:h-12',
} as const

type BrandLogoSize = keyof typeof SIZE

type BrandLogoProps = {
  size?: BrandLogoSize
  className?: string
  priority?: boolean
}

export function BrandLogo({ size = 'nav', className, priority }: BrandLogoProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt="O Cake Cafe"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      unoptimized
      className={cn(
        'w-auto max-h-full border-0 bg-transparent object-contain object-left outline-none ring-0',
        SIZE[size],
        className,
      )}
    />
  )
}
