'use client'

import { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'
import { animate, motion, type Variants } from 'framer-motion'

import { cn } from '@/lib/utils'

interface ReviewSummaryCardProps {
  /** The average rating value. */
  rating: number
  /** The total number of reviews. */
  reviewCount: number
  /** The maximum possible rating, used to render stars. */
  maxRating?: number
  /** A descriptive summary text line. */
  summaryText: string
  /** Optional class name for custom styling. */
  className?: string
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

const starVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (index: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.2 + index * 0.1,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
}

/**
 * A responsive and theme-adaptive card that displays an animated rating summary.
 */
export function ReviewSummaryCard({
  rating,
  reviewCount,
  maxRating = 5,
  summaryText,
  className,
}: ReviewSummaryCardProps) {
  const ratingRef = useRef<HTMLSpanElement>(null)
  const reviewCountRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const ratingControl = animate(0, rating, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate(value) {
        if (ratingRef.current) {
          ratingRef.current.textContent = value.toFixed(1)
        }
      },
    })

    const reviewCountControl = animate(0, reviewCount, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate(value) {
        if (reviewCountRef.current) {
          reviewCountRef.current.textContent = new Intl.NumberFormat('en-US').format(
            Math.round(value),
          )
        }
      },
    })

    return () => {
      ratingControl.stop()
      reviewCountControl.stop()
    }
  }, [rating, reviewCount])

  return (
    <motion.div
      className={cn(
        'flex w-full max-w-xs flex-col items-center justify-center rounded-xl border bg-card p-6 text-center shadow-sm',
        className,
      )}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      aria-label={`Rating: ${rating} out of ${maxRating} based on ${reviewCount} reviews.`}
    >
      <div className="flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: maxRating }, (_, index) => {
          const fill = Math.min(1, Math.max(0, rating - index))
          // Partial stars render at 75% so a 4.9 reads as nearly full
          const displayFill = fill > 0 && fill < 1 ? 0.75 : fill

          return (
            <motion.div key={index} custom={index} variants={starVariants}>
              <span className="relative inline-flex size-6">
                <Star
                  className="size-6 text-muted-foreground/50"
                  fill="currentColor"
                />
                {displayFill > 0 && (
                  <span
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${displayFill * 100}%` }}
                  >
                    <Star
                      className="size-6 max-w-none shrink-0 text-yellow-400"
                      fill="currentColor"
                    />
                  </span>
                )}
              </span>
            </motion.div>
          )
        })}
      </div>

      <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
        <span ref={ratingRef}>0.0</span>
        <span className="text-3xl font-semibold">
          {' '}
          (<span ref={reviewCountRef}>0</span> Reviews)
        </span>
      </h2>

      <p className="mt-2 text-sm text-muted-foreground">{summaryText}</p>
    </motion.div>
  )
}
