import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { BrandStory } from '@/components/brand-story'
import { MenuShowcase } from '@/components/menu-showcase'
import { Gallery } from '@/components/gallery'
import { Experience } from '@/components/experience'
import { Testimonials } from '@/components/testimonials'
import { Visit } from '@/components/visit'
import { SiteFooter } from '@/components/site-footer'
import { MobileCta } from '@/components/mobile-cta'

export default function Page() {
  return (
    <main className="bg-background">
      <SiteNav />
      <Hero />
      <BrandStory />
      <MenuShowcase />
      <Gallery />
      <Experience />
      <Testimonials />
      <Visit />
      <SiteFooter />
      <MobileCta />
    </main>
  )
}
