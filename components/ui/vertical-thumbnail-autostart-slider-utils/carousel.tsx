'use client'

import type { EmblaCarouselType } from 'embla-carousel'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { cn } from '@/lib/utils'

type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugins = Parameters<typeof useEmblaCarousel>[1]

interface Thumbnail {
  alt: string
  index: number
  src: string
}

interface CarouselContextValue {
  api: EmblaCarouselType | undefined
  carouselRef: UseEmblaCarouselType[0]
  registerThumbnail: (thumbnail: Thumbnail) => () => void
  scrollTo: (index: number) => void
  selectedIndex: number
  thumbnails: Thumbnail[]
}

const CarouselContext = createContext<CarouselContextValue | null>(null)
const SliderIndexContext = createContext(0)

function useCarousel() {
  const context = useContext(CarouselContext)
  if (!context) throw new Error('Carousel components must be used inside <Carousel />')
  return context
}

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  dir?: 'ltr' | 'rtl'
  options?: CarouselOptions
  plugins?: CarouselPlugins
}

const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  ({ children, className, options, plugins, ...props }, ref) => {
    const [carouselRef, api] = useEmblaCarousel(options, plugins)
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [thumbnails, setThumbnails] = useState<Thumbnail[]>([])

    const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }, [])

    useEffect(() => {
      if (!api) return
      onSelect(api)
      api.on('select', onSelect)
      api.on('reInit', onSelect)

      return () => {
        api.off('select', onSelect)
        api.off('reInit', onSelect)
      }
    }, [api, onSelect])

    const registerThumbnail = useCallback((thumbnail: Thumbnail) => {
      setThumbnails((current) => {
        const next = current.filter((item) => item.index !== thumbnail.index)
        return [...next, thumbnail].sort((a, b) => a.index - b.index)
      })

      return () => {
        setThumbnails((current) => current.filter((item) => item.index !== thumbnail.index))
      }
    }, [])

    const scrollTo = useCallback((index: number) => api?.scrollTo(index), [api])

    const value = useMemo(
      () => ({
        api,
        carouselRef,
        registerThumbnail,
        scrollTo,
        selectedIndex,
        thumbnails,
      }),
      [api, carouselRef, registerThumbnail, scrollTo, selectedIndex, thumbnails],
    )

    return (
      <CarouselContext.Provider value={value}>
        <div
          ref={ref}
          className={cn('relative', className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    )
  },
)
Carousel.displayName = 'Carousel'

const SliderContainer = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => {
    const { carouselRef } = useCarousel()

    return (
      <div ref={carouselRef} className={cn('overflow-hidden', className)}>
        <div ref={ref} className="flex h-full flex-col" {...props}>
          {React.Children.map(children, (child, index) => (
            <SliderIndexContext.Provider key={index} value={index}>
              {child}
            </SliderIndexContext.Provider>
          ))}
        </div>
      </div>
    )
  },
)
SliderContainer.displayName = 'SliderContainer'

interface SliderProps extends React.HTMLAttributes<HTMLDivElement> {
  thumbnailAlt?: string
  thumbnailSrc: string
}

const Slider = forwardRef<HTMLDivElement, SliderProps>(
  ({ children, className, thumbnailAlt = '', thumbnailSrc, ...props }, ref) => {
    const index = useContext(SliderIndexContext)
    const { registerThumbnail } = useCarousel()

    useEffect(
      () => registerThumbnail({ alt: thumbnailAlt, index, src: thumbnailSrc }),
      [index, registerThumbnail, thumbnailAlt, thumbnailSrc],
    )

    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        aria-label={`Slide ${index + 1}`}
        className={cn('min-h-0 min-w-0 shrink-0 basis-full', className)}
        {...props}
      >
        {children}
      </div>
    )
  },
)
Slider.displayName = 'Slider'

interface ThumbsSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  thumbsSliderClassName?: string
}

const ThumbsSlider = forwardRef<HTMLDivElement, ThumbsSliderProps>(
  ({ className, thumbsSliderClassName, ...props }, ref) => {
    const { scrollTo, selectedIndex, thumbnails } = useCarousel()
    const containerRef = useRef<HTMLDivElement | null>(null)

    const setContainerRef = useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    // Keep the active thumb visible inside the thumbs strip only — never
    // call scrollIntoView, which would also scroll the page and yank the
    // user back to the gallery while autoplay advances.
    const activeThumbnail = useCallback((node: HTMLButtonElement | null) => {
      const container = containerRef.current
      if (!node || !container) return

      const thumbTop = node.offsetTop
      const thumbBottom = thumbTop + node.offsetHeight
      const viewTop = container.scrollTop
      const viewBottom = viewTop + container.clientHeight

      if (thumbTop < viewTop) {
        container.scrollTo({ top: thumbTop, behavior: 'smooth' })
      } else if (thumbBottom > viewBottom) {
        container.scrollTo({
          top: thumbBottom - container.clientHeight,
          behavior: 'smooth',
        })
      }
    }, [])

    return (
      <div
        ref={setContainerRef}
        className={cn(
          'flex max-h-full flex-col gap-2 overflow-y-auto overscroll-contain pr-1',
          '[scrollbar-color:rgba(43,33,27,0.35)_transparent] [scrollbar-width:thin]',
          className,
        )}
        aria-label="Choose a gallery image"
        {...props}
      >
        {thumbnails.map((thumbnail) => {
          const isActive = selectedIndex === thumbnail.index

          return (
            <button
              key={`${thumbnail.src}-${thumbnail.index}`}
              ref={isActive ? activeThumbnail : undefined}
              type="button"
              onClick={() => scrollTo(thumbnail.index)}
              className={cn(
                'relative aspect-square w-full shrink-0 overflow-hidden rounded-xl border-2 bg-cream',
                'transition-[border-color,opacity,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2',
                isActive
                  ? 'border-espresso opacity-100'
                  : 'border-transparent opacity-60 hover:scale-[1.02] hover:opacity-100',
                thumbsSliderClassName,
              )}
              aria-label={`Show image ${thumbnail.index + 1}${thumbnail.alt ? `: ${thumbnail.alt}` : ''}`}
              aria-current={isActive ? 'true' : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumbnail.src}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
          )
        })}
      </div>
    )
  },
)
ThumbsSlider.displayName = 'ThumbsSlider'

function SliderDotButton() {
  return null
}

export { Carousel, Slider, SliderContainer, SliderDotButton, ThumbsSlider }
