'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  /** delay in ms before the reveal animation starts */
  delay?: number
  as?: 'div' | 'section' | 'li' | 'figure' | 'article' | 'span'
  /** 'up' = fade/slide up, 'mask' = clip-path wipe (for images) */
  variant?: 'up' | 'mask'
}

export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const Tag = as as 'div'

  return (
    <Tag
      ref={ref as never}
      className={cn(variant === 'mask' ? 'mask-reveal' : 'reveal', visible && 'is-visible', className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
