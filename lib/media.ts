export const PLACEHOLDER_IMAGE = '/placeholder.svg'

/** Return a usable image src, falling back when missing or blank. */
export function mediaSrc(src?: string | null): string {
  if (typeof src !== 'string') return PLACEHOLDER_IMAGE
  const trimmed = src.trim()
  return trimmed.length > 0 ? trimmed : PLACEHOLDER_IMAGE
}
