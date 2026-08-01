import Image from 'next/image'

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Image
            src="/o-cake-logo.png"
            alt="O Cake Cafe"
            width={986}
            height={323}
            className="h-40 w-auto border-0 bg-transparent object-contain outline-none ring-0 md:h-48"
            unoptimized
          />
          <p className="mt-3 max-w-sm font-accent text-lg italic text-cream/70">
            Every slice is a small ceremony.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm sm:gap-16">
          <div className="space-y-2 text-cream/75">
            <p className="font-medium uppercase tracking-label text-cream/90">Find Us</p>
            <p>1005 Race St</p>
            <p>Philadelphia, PA 19107</p>
          </div>
          <div className="space-y-2 text-cream/75">
            <p className="font-medium uppercase tracking-label text-cream/90">Hours</p>
            <p>Open daily</p>
            <p>10:30 AM – 9:00 PM</p>
            <a href="tel:+19178606869" className="block hover:text-gold">
              (917) 860-6869
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-5 py-6 text-xs text-cream/50 md:px-8">
          © {new Date().getFullYear()} O Cake Cafe · Chinatown, Philadelphia
        </div>
      </div>
    </footer>
  )
}
