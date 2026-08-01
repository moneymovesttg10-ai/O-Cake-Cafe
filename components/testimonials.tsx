"use client"

import googleReviewsJson from "@/public/client-media/google_reviews.json"
import { ReviewSummaryCard } from "@/components/ui/card-2"
import CarouselCard, {
  type CarouselCardData,
} from "@/components/ui/carousel-card-1"

type GoogleReview = {
  name?: string | null
  avatar?: string | null
  rating?: number | null
  date?: string | null
  text?: string | null
  photos?: (string | null)[] | null
}

type GoogleReviewsFile =
  | GoogleReview[]
  | {
      reviews?: GoogleReview[]
    }

const reviewData = googleReviewsJson as GoogleReviewsFile
const rawReviews = Array.isArray(reviewData)
  ? reviewData
  : reviewData?.reviews ?? []

const relativeDatePattern =
  /^(?:edited\s+)?(?:an?|one|\d+)\s+(?:minute|hour|day|week|month|year)s?\s+ago$/i
const reviewMetadataPattern =
  /^(?:order type|price per person|food:|service:|atmosphere:|wait time|seating type|kid-friendliness|noise level|reservation|group size|recommendation for vegetarians|vegetarian offerings|response from the owner|like$|share$|\+\d+$|\d+:\d+$)/i

function normalizeReview(review: GoogleReview): GoogleReview {
  const rawLines = (review?.date || review?.text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
  const dateIndex = rawLines.findIndex((line) =>
    relativeDatePattern.test(line),
  )
  const extractedName = rawLines[0]
  const bodyStart = dateIndex >= 0 ? dateIndex + 1 : 0
  const bodyLines = rawLines
    .slice(bodyStart)
    .filter((line) => line !== "NEW" && line !== "" && line !== "")
  const metadataIndex = bodyLines.findIndex((line) =>
    reviewMetadataPattern.test(line),
  )
  const extractedText = bodyLines
    .slice(0, metadataIndex >= 0 ? metadataIndex : undefined)
    .join("\n")

  return {
    ...review,
    name:
      review?.name && review.name !== "Google Customer"
        ? review.name
        : extractedName || "Google Customer",
    date: dateIndex >= 0 ? rawLines[dateIndex] : review?.date,
    text: extractedText || review?.text,
  }
}

const reviews = rawReviews.map(normalizeReview)

const carouselReviews: CarouselCardData[] = reviews.flatMap((review, index) => {
  const photo = review.photos?.find((item): item is string => Boolean(item))
  const content = review.text?.trim()

  if (!photo || !content) return []

  return [{
    id: index + 1,
    imgUrl: photo,
    content,
    alt: `Customer photo shared by ${review.name || "a Google customer"}`,
    author: review.name || "Google Customer",
    avatar: review.avatar || undefined,
    rating: review.rating ?? 0,
    date: review.date || "Google review",
  }]
})

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-background py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-5 text-[11px] font-medium uppercase tracking-label text-mocha">
              Reviews from the Neighborhood
            </p>
            <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[1.05] tracking-tightest text-ink sm:text-5xl md:text-6xl">
              A little joy, shared around the table.
            </h2>
          </div>
          <ReviewSummaryCard
            rating={4.9}
            reviewCount={82}
            summaryText="Outstanding: Rated 4.9 with 82 reviews."
            className="w-full max-w-sm border-gold/25 bg-cream/45 shadow-none md:w-72"
          />
        </div>

        <div className="mt-12 md:mt-16">
          <CarouselCard data={carouselReviews} cardsPerView={3} />
          <p className="mt-4 px-2 text-[10px] font-medium uppercase tracking-label text-mocha/70">
            Hover or focus a photo to read the full review
          </p>
        </div>
      </div>
    </section>
  )
}
