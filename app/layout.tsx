import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Instrument_Serif, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'O Cake Cafe — A Chinatown Dessert Atelier in Philadelphia',
  description:
    'O Cake Cafe blends Japanese-inspired cake craft with European pastry elegance in the heart of Chinatown, Philadelphia. Hokkaido cheesecake, matcha, mochi, soy pudding, and in-cafe cake decorating. Open daily 10:30 AM–9:00 PM.',
  generator: 'v0.app',
  referrer: 'no-referrer',
}

export const viewport: Viewport = {
  themeColor: '#faf7f0',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${instrument.variable} bg-background`}
    >
      <head>
        <meta name="referrer" content="no-referrer" />
      </head>
      <body className="antialiased font-sans">
        {children}

        {process.env.NODE_ENV === 'production' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}