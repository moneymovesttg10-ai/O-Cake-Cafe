import { Reveal } from '@/components/reveal'
import { SafeImage } from '@/components/safe-image'
import { mediaSrc } from '@/lib/media'
import media from '@/public/client-media/config.json'

export function BrandStory() {
  return (
    <section id="story" className="relative overflow-hidden bg-background py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Oversized editorial opener */}
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
              Our Story
            </p>
          </Reveal>
          <Reveal as="div" delay={80} className="md:col-span-9">
            <h2 className="font-serif text-4xl font-medium leading-[1.02] tracking-tightest text-balance text-ink sm:text-5xl md:text-6xl">
              The best deserts right in the heart of chinatown.
            </h2>
          </Reveal>
        </div>

        {/* Asymmetric image + text with overlap */}
        <div className="relative mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-0">
          <Reveal
            variant="mask"
            delay={100}
            className="relative md:col-span-7"
          >
            <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] md:aspect-3/2">
              <SafeImage
                src={mediaSrc(media.about)}
                alt="A pastry chef's hands smoothing icing onto a cake with a spatula"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal
            delay={220}
            className="md:col-span-6 md:col-start-7 md:-mt-16 md:self-end"
          >
            <div className="rounded-[2rem] bg-beige p-8 md:p-12">
              <div className="space-y-5 text-base leading-relaxed text-brown md:text-lg">
                <p>
                  O Cake Cafe began with a simple belief: that the traditions of
                  the East Asian dessert table — silky soy pudding, chewy mochi,
                  ceremonial matcha — deserve the same care a Parisian pastry
                  house gives a gateau.
                </p>
                <p>
                  So we built a room where the two meet. Airy Hokkaido
                  cheesecakes rise beside brown-sugar boba, and custom bento
                  cakes wait under glass like little jewels.
                </p>
              </div>
              <p className="mt-8 font-accent text-2xl italic leading-snug text-ink md:text-3xl">
                &ldquo;Built for a neighborhood, priced for everyone.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
