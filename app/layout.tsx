import type { Metadata } from 'next'
import { Instrument_Sans, Lora, Inter, Caveat } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import { skSK } from '@clerk/localizations'
import { clerkAppearance } from '@/lib/members/clerkAppearance'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-instrument',
  display: 'swap',
})
const lora = Lora({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-lora',
  display: 'swap',
})
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})
const caveat = Caveat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Dominik Žažo · Zápisky o peniazoch, čase a pokoji',
  description: 'Študujem ekonómiu, venujem sa Bitcoinu a píšem krátke týždenné zápisky o peniazoch, čase a pokojnom živote.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const hasClerkKey = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)

  return (
    <html
      lang="sk"
      className={`${instrumentSans.variable} ${lora.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="bg-white text-neutral-900 font-inter antialiased min-h-screen selection:bg-stone-200 selection:text-neutral-900">
        {hasClerkKey ? (
          <ClerkProvider localization={skSK} appearance={clerkAppearance} afterSignOutUrl="/clenska">
            {children}
          </ClerkProvider>
        ) : (
          children
        )}
      </body>
    </html>
  )
}
