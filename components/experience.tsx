import { Reveal } from '@/components/reveal'
import { SafeImage } from '@/components/safe-image'
import { mediaSrc } from '@/lib/media'
import media from '@/public/client-media/config.json'

const MOMENTS = [
  {
    title: 'A birthday',
    copy: 'Candles, a lopsided rosette, and a cake that is unmistakably yours.',
  },
  {
    title: 'A rainy afternoon',
    copy: 'Two friends, two piping bags, and nowhere else to be.',
  },
  {
    title: 'A first date',
    copy: 'Matcha going cold because the conversation got good.',
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-espresso text-ivory">
      {/* Full-bleed editorial photo with the decorating moment */}
      <div className="relative min-h-[92svh] w-full">
        <SafeImage
          src={mediaSrc(media.features)}
          alt="Two people decorating a cake together with piping bags at a cafe table"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/30" />

        <div className="relative flex min-h-[92svh] items-end">
          <div className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
            <Reveal className="max-w-3xl">
              <p className="text-[11px] font-medium uppercase tracking-label text-blush">
                The Signature Experience
              </p>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.0] tracking-tightest text-balance text-ivory sm:text-6xl md:text-7xl">
                Come for the cake. Stay for the making of it.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
                Sit down at our decorating table, pick your colors, and pipe your
                first rosette. You leave with a cake only you could have made —
                and a story to go with it.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Storytelling moments — quiet three-beat, on the dark ground */}
      <div className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-36">
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-ivory/12 bg-ivory/12 md:grid-cols-3">
          {MOMENTS.map((m, i) => (
            <Reveal
              key={m.title}
              delay={i * 120}
              className="bg-espresso p-8 md:p-10"
            >
              <p className="font-accent text-3xl italic text-blush md:text-4xl">
                {m.title}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ivory/75">
                {m.copy}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <a
            href="#visit"
            className="group mt-14 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-label text-ivory"
          >
            Plan your visit
            <span className="h-px w-10 bg-gold transition-all duration-300 group-hover:w-16" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
