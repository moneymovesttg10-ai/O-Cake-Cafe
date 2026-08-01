'use client'

import type { EmblaOptionsType } from 'embla-carousel'
import Autoplay from 'embla-carousel-autoplay'
import { useMemo } from 'react'

import { SafeImage } from '@/components/safe-image'
import {
  Carousel,
  Slider,
  SliderContainer,
  ThumbsSlider,
} from '@/components/ui/vertical-thumbnail-autostart-slider-utils/carousel'
import { cn } from '@/lib/utils'

export interface VerticalSliderImage {
  alt: string
  src: string
}

interface VerticalThumbnailAutostartSliderProps {
  className?: string
  images: VerticalSliderImage[]
  onImageClick?: (image: VerticalSliderImage, index: number) => void
}

const OPTIONS: EmblaOptionsType = {
  align: 'start',
  axis: 'y',
  loop: true,
}

export default function VerticalThumbnailAutostartSlider({
  className,
  images,
  onImageClick,
}: VerticalThumbnailAutostartSliderProps) {
  const plugins = useMemo(
    () => [
      Autoplay({
        delay: 3500,
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
    [],
  )

  if (images.length === 0) return null

  return (
    <Carousel
      options={OPTIONS}
      plugins={plugins}
      dir="ltr"
      className={cn('grid grid-cols-[minmax(0,1fr)_4.5rem] gap-4 sm:gap-6 md:grid-cols-[minmax(0,1fr)_5.5rem]', className)}
      aria-label="O Cake Cafe photo gallery"
    >
      <SliderContainer className="h-[28rem] rounded-2xl bg-espresso shadow-[0_24px_70px_-34px_rgba(43,33,27,0.65)] sm:h-[34rem] md:h-[40rem]">
        {images.map((image, index) => (
          <Slider
            key={`${image.src}-${index}`}
            className="relative h-full w-full"
            thumbnailSrc={image.src}
            thumbnailAlt={image.alt}
          >
            <button
              type="button"
              onClick={() => onImageClick?.(image, index)}
              className={cn(
                'relative h-full w-full overflow-hidden rounded-2xl text-left',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset',
                onImageClick ? 'cursor-zoom-in' : 'cursor-default',
              )}
              aria-label={onImageClick ? `Open ${image.alt}` : image.alt}
            >
              <SafeImage
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 1100px, (min-width: 768px) 85vw, 75vw"
                unoptimized
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </button>
          </Slider>
        ))}
      </SliderContainer>

      <div className="min-h-0 border-l border-espresso/15 pl-3 sm:pl-4">
        <ThumbsSlider className="h-[28rem] sm:h-[34rem] md:h-[40rem]" />
      </div>
    </Carousel>
  )
}
