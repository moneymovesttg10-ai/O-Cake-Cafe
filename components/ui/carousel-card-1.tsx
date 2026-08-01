'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { SafeImage } from '@/components/safe-image'
import { cn } from '@/lib/utils'

export interface CarouselCardData {
  id: number
  imgUrl: string
  content: string
  alt?: string
  author?: string
  avatar?: string
  rating?: number
  date?: string
}

interface CarouselCardProps {
  data: CarouselCardData[]
  showCarousel?: boolean
  cardsPerView?: number
  onCardClick?: (card: CarouselCardData) => void
}

export default function CarouselCard({
  data,
  showCarousel = true,
  cardsPerView = 3,
  onCardClick,
}: CarouselCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const updateVisibleCount = () => {
      const responsiveCount =
        window.innerWidth >= 1024 ? cardsPerView : window.innerWidth >= 640 ? Math.min(2, cardsPerView) : 1

      setVisibleCount(Math.max(1, responsiveCount))
      setCurrentIndex(0)
    }

    updateVisibleCount()
    window.addEventListener('resize', updateVisibleCount)

    return () => window.removeEventListener('resize', updateVisibleCount)
  }, [cardsPerView])

  useEffect(
    () => () => {
      if (animationTimerRef.current) clearTimeout(animationTimerRef.current)
    },
    [],
  )

  const canNavigate = showCarousel && data.length > visibleCount
  const renderedCount = canNavigate ? visibleCount + 1 : Math.min(visibleCount, data.length)
  const step = renderedCount > 0 ? 100 / renderedCount : 100

  const finishAnimation = (callback?: () => void) => {
    animationTimerRef.current = setTimeout(() => {
      callback?.()
      setIsAnimating(false)
    }, 500)
  }

  const nextSlide = () => {
    if (isAnimating || !canNavigate || !containerRef.current) return

    setIsAnimating(true)
    containerRef.current.style.transition = 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)'
    containerRef.current.style.transform = `translateX(-${step}%)`

    finishAnimation(() => {
      setCurrentIndex((index) => (index + 1) % data.length)
      if (containerRef.current) {
        containerRef.current.style.transition = 'none'
        containerRef.current.style.transform = 'translateX(0)'
      }
    })
  }

  const prevSlide = () => {
    if (isAnimating || !canNavigate || !containerRef.current) return

    setIsAnimating(true)
    const previousIndex = (currentIndex - 1 + data.length) % data.length
    containerRef.current.style.transition = 'none'
    containerRef.current.style.transform = `translateX(-${step}%)`
    setCurrentIndex(previousIndex)

    void containerRef.current.offsetWidth
    containerRef.current.style.transition = 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)'
    containerRef.current.style.transform = 'translateX(0)'
    finishAnimation()
  }

  const visibleCards = Array.from({ length: renderedCount }, (_, index) => {
    return data[(currentIndex + index) % data.length]
  })

  if (data.length === 0) return null

  return (
    <div className="relative w-full">
      <div className="overflow-hidden rounded-2xl">
        <div
          ref={containerRef}
          className="flex"
          style={{
            width: `${(renderedCount / Math.min(visibleCount, data.length)) * 100}%`,
            transform: 'translateX(0)',
          }}
        >
          {visibleCards.map((card, index) => {
            const hasReviewByline = Boolean(
              card.author || card.avatar || card.rating !== undefined || card.date,
            )

            return (
              <div
                key={`${card.id}-${currentIndex}-${index}`}
                className="shrink-0 px-2"
                style={{ width: `${100 / renderedCount}%` }}
              >
                <article
                  tabIndex={0}
                  role={onCardClick ? 'button' : undefined}
                  onClick={() => onCardClick?.(card)}
                  onKeyDown={(event) => {
                    if (onCardClick && (event.key === 'Enter' || event.key === ' ')) {
                      event.preventDefault()
                      onCardClick(card)
                    }
                  }}
                  className={cn(
                    'group relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-espresso text-left shadow-[0_18px_50px_-28px_rgba(43,33,27,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-beige',
                    onCardClick && 'cursor-pointer',
                  )}
                  aria-label={
                    hasReviewByline
                      ? `Review from ${card.author ?? 'a Google customer'}`
                      : `View image: ${card.alt ?? card.content}`
                  }
                >
                <SafeImage
                  src={card.imgUrl}
                  alt={card.alt ?? ''}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0" />

                  <div className="absolute inset-x-0 bottom-0 p-5 text-cream transition-all duration-300 group-hover:translate-y-4 group-hover:opacity-0 group-focus-visible:translate-y-4 group-focus-visible:opacity-0">
                    {hasReviewByline && <ReviewByline card={card} />}
                    <p className={cn('line-clamp-2 text-sm leading-relaxed', hasReviewByline && 'mt-3')}>
                      {card.content}
                    </p>
                  </div>

                  <div className="absolute inset-0 flex translate-y-full flex-col bg-espresso/95 p-5 text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {hasReviewByline && <ReviewByline card={card} />}
                    <p className={cn(
                      'overflow-y-auto whitespace-pre-line pr-2 text-sm leading-relaxed [scrollbar-color:rgba(250,247,240,0.45)_transparent]',
                      hasReviewByline && 'mt-5',
                    )}>
                      {card.content}
                    </p>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>

      {canNavigate && (
        <div className="mt-6 flex items-center justify-end gap-3 px-2">
          <button
            type="button"
            onClick={prevSlide}
            disabled={isAnimating}
            className={cn(
              'grid size-11 place-items-center rounded-full border border-espresso/20 text-espresso transition-colors',
              'hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-wait disabled:opacity-50',
            )}
            aria-label="Previous gallery image"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            disabled={isAnimating}
            className={cn(
              'grid size-11 place-items-center rounded-full border border-espresso/20 text-espresso transition-colors',
              'hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-wait disabled:opacity-50',
            )}
            aria-label="Next gallery image"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

function ReviewByline({ card }: { card: CarouselCardData }) {
  const rating = Math.max(0, Math.min(5, Math.round(card.rating ?? 0)))

  return (
    <div className="flex items-center gap-3">
      {card.avatar && (
        <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-cream/15">
          <SafeImage
            src={card.avatar}
            alt=""
            fill
            sizes="40px"
            className="object-cover"
          />
        </span>
      )}
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium">
          {card.author ?? 'Google Customer'}
        </span>
        <span className="mt-1 flex items-center gap-2">
          <span
            className="flex gap-0.5 text-gold"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, starIndex) => (
              <Star
                key={starIndex}
                className="size-3.5"
                fill={starIndex < rating ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            ))}
          </span>
          {card.date && (
            <span className="truncate text-[11px] text-cream/65">
              {card.date}
            </span>
          )}
        </span>
      </span>
    </div>
  )
}
