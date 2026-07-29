'use client'

import Image, { type ImageProps } from 'next/image'
import { PLACEHOLDER_IMAGE, mediaSrc } from '@/lib/media'
import { cn } from '@/lib/utils'

type SafeImageProps = Omit<ImageProps, 'src'> & {
  src?: ImageProps['src'] | null
  fallbackSrc?: string
}

function isGoogleCdnUrl(src: string): boolean {
  return /googleusercontent\.com|ggpht\.com/i.test(src)
}

/**
 * Image wrapper for external Google CDN photos:
 * - native <img> for Google URLs so referrerPolicy is honored without Next/Image quirks
 * - empty/missing src uses a local fallback
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = PLACEHOLDER_IMAGE,
  fill,
  priority,
  className,
  sizes,
  width,
  height,
  ...props
}: SafeImageProps) {
  const resolvedSrc = mediaSrc(typeof src === 'string' ? src : src ? String(src) : '')
  const currentSrc = resolvedSrc === PLACEHOLDER_IMAGE ? fallbackSrc : resolvedSrc

  if (isGoogleCdnUrl(currentSrc)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={currentSrc}
        alt={alt ?? ''}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        className={cn(fill && 'absolute inset-0 h-full w-full', className)}
      />
    )
  }

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      width={width}
      height={height}
      className={className}
      unoptimized={true}
      referrerPolicy="no-referrer"
    />
  )
}
