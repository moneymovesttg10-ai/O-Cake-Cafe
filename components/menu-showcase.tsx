import { Reveal } from '@/components/reveal'
import { SafeImage } from '@/components/safe-image'
import { mediaSrc } from '@/lib/media'
import media from '@/public/client-media/config.json'

/**
 * Editorial menu spread — no cards, no buttons.
 * Each block is hand-composed so the rhythm varies down the section:
 * image-left/text-right, full-bleed overlay, a two-up pairing, and text-led moments.
 */
export function MenuShowcase() {
  const products = {
    cheesecake: mediaSrc(media.products?.cheesecake),
    bento: mediaSrc(media.products?.bento),
    matcha: mediaSrc(media.products?.matcha),
    boba: mediaSrc(media.products?.boba),
    soypudding: mediaSrc(media.products?.soypudding),
    mochi: mediaSrc(media.products?.mochi),
  }

  return (
    <section id="menu" className="bg-background py-28 md:py-40">
      {/* Section opener */}
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
              The Menu
            </p>
          </Reveal>
          <Reveal delay={80} className="md:col-span-6">
            <h2 className="font-serif text-4xl font-medium leading-[1.02] tracking-tightest text-balance text-ink sm:text-5xl md:text-6xl">
              A small case, quietly full of favorites.
            </h2>
          </Reveal>
          <Reveal delay={160} className="md:col-span-3 md:pb-2">
            <p className="text-base leading-relaxed text-brown">
              Most treats are $1–10 — because good cake shouldn&apos;t be a
              special occasion.
            </p>
          </Reveal>
        </div>
      </div>

      {/* 1 — Signature: image left, text right */}
      <div className="mx-auto mt-20 max-w-7xl px-5 md:mt-28 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal variant="mask" className="md:col-span-7">
            <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] md:aspect-4/3">
              <SafeImage
                src={products.cheesecake}
                alt="A slice of airy Hokkaido cheesecake"
                fill
                sizes="(min-width: 768px) 58vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={140} className="md:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
              Signature Cakes
            </p>
            <h3 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tightest text-balance text-ink md:text-5xl">
              Hokkaido Cheesecake
            </h3>
            <p className="mt-5 max-w-md font-accent text-xl italic leading-relaxed text-brown md:text-2xl">
              Cloud-soft and barely sweet — it wobbles when the plate moves.
            </p>
            <p className="mt-6 text-sm font-medium uppercase tracking-label text-gold">
              From $6 the slice
            </p>
          </Reveal>
        </div>
      </div>

      {/* 2 — Full-bleed overlay: made-to-order bento cakes */}
      <div className="mt-24 md:mt-32">
        <Reveal variant="mask">
          <div className="relative mx-auto aspect-4/5 max-w-[110rem] overflow-hidden sm:aspect-16/10 md:aspect-21/9">
            <SafeImage
              src={products.bento}
              alt="A small decorated bento cake in an open box"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent md:bg-gradient-to-r md:from-espresso/80 md:via-espresso/25 md:to-transparent" />
            <div className="absolute inset-0 flex items-end md:items-center">
              <div className="mx-auto w-full max-w-7xl px-5 pb-10 md:px-8 md:pb-0">
                <div className="max-w-lg">
                  <p className="text-[11px] font-medium uppercase tracking-label text-ivory/85">
                    Made to Order
                  </p>
                  <h3 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tightest text-balance text-ivory md:text-6xl">
                    Custom Bento Cakes
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-ivory/85 md:text-lg">
                    Palm-sized cakes, decorated to order in soft pastel
                    buttercream — a little message, a little moment, boxed and
                    tied with string.
                  </p>
                  <p className="mt-6 text-sm font-medium uppercase tracking-label text-blush">
                    From $10 each
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 3 — Coffee & Matcha: text intro + two-up pairing */}
      <div className="mx-auto mt-24 max-w-7xl px-5 md:mt-32 md:px-8">
        <Reveal className="max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
            Coffee & Matcha
          </p>
          <h3 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tightest text-balance text-ink md:text-5xl">
            Something warm to sit with.
          </h3>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:gap-12">
          <Reveal variant="mask" delay={80}>
            <div className="relative aspect-square overflow-hidden rounded-[2rem]">
              <SafeImage
                src={products.matcha}
                alt="A matcha latte with latte art and rising steam"
                fill
                sizes="(min-width: 640px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h4 className="font-serif text-2xl font-medium text-ink">Matcha Latte</h4>
              <span className="text-sm font-medium uppercase tracking-label text-gold">$5</span>
            </div>
            <p className="mt-2 text-base leading-relaxed text-brown">
              Stone-ground ceremonial matcha, steamed milk, a gentle bitterness.
            </p>
          </Reveal>

          <Reveal variant="mask" delay={200} className="sm:mt-16">
            <div className="relative aspect-square overflow-hidden rounded-[2rem]">
              <SafeImage
                src={products.boba}
                alt="A glass of brown sugar boba milk"
                fill
                sizes="(min-width: 640px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h4 className="font-serif text-2xl font-medium text-ink">Brown Sugar Boba</h4>
              <span className="text-sm font-medium uppercase tracking-label text-gold">$5</span>
            </div>
            <p className="mt-2 text-base leading-relaxed text-brown">
              Caramelized brown sugar streaked down a cold glass of milk.
            </p>
          </Reveal>
        </div>
      </div>

      {/* 4 — Soy Pudding & Cold Treats: text left, image right (on beige band) */}
      <div className="mt-24 bg-beige py-20 md:mt-32 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
            <Reveal className="md:col-span-5 md:order-1">
              <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
                Soy Pudding & Cold Treats
              </p>
              <h3 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tightest text-balance text-ink md:text-5xl">
                Silky, spooned, and just-sweet-enough.
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-brown md:text-lg">
                Warm tofu pudding under brown-sugar syrup and boba, alongside
                seasonal ice cream and cold treats for the walk home.
              </p>
              <p className="mt-6 text-sm font-medium uppercase tracking-label text-gold">
                From $4
              </p>
            </Reveal>
            <Reveal variant="mask" delay={140} className="md:col-span-7 md:order-2">
              <div className="relative aspect-4/3 overflow-hidden rounded-[2rem]">
                <SafeImage
                  src={products.soypudding}
                  alt="A bowl of silky soy pudding with brown sugar and boba"
                  fill
                  sizes="(min-width: 768px) 58vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* 5 — Pastries & Mochi: text-led moment with a smaller image */}
      <div className="mx-auto mt-24 max-w-7xl px-5 md:mt-32 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-label text-mocha">
              Pastries & Mochi
            </p>
            <h3 className="mt-4 font-serif text-4xl font-medium leading-[1.05] tracking-tightest text-balance text-ink md:text-6xl">
              Pillowy, dusted, and made fresh through the day.
            </h3>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brown md:text-lg">
              A rotating little case of mochi, seasonal pastries, and small
              bites — the kind of three-dollar treat that turns an ordinary
              Tuesday into a good one.
            </p>
            <p className="mt-6 text-sm font-medium uppercase tracking-label text-gold">
              $2–4 each
            </p>
          </Reveal>
          <Reveal variant="mask" delay={160} className="md:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[2rem]">
              <SafeImage
                src={products.mochi}
                alt="An assortment of dusted mochi and small pastries"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
