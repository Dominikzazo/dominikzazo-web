'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/**
 * Sticky minimalist navigation bar with direct anchor/route links and consolidated subscribe CTA.
 */
export default function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isZapisky = pathname?.startsWith('/zapisky')
  const isBitcoinSchool = pathname?.startsWith('/bitcoinova-skola')

  function scrollToSubscribe(e: React.MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById('odber')
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => {
      const input =
        document.getElementById('hero-email-input') ||
        document.getElementById('zapisky-email-input') ||
        document.getElementById('bs-email-input') ||
        document.getElementById('footer-email-input')
      input?.focus({ preventScroll: true })
    }, 350)
  }

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-white/85 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="font-inter font-bold text-[14px] sm:text-[16px] tracking-[-0.025em] text-neutral-900 whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span>Dominik Žažo</span>
        </Link>

        <nav aria-label="Hlavná navigácia" className="flex items-center gap-0.5 sm:gap-2">
          <Link
            href="/zapisky"
            className={`hidden sm:inline-flex px-2.5 sm:px-3 py-1.5 rounded-full text-[13px] sm:text-[14px] font-medium transition-colors whitespace-nowrap ${
              isZapisky
                ? 'text-neutral-900 bg-stone-100'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-stone-100'
            }`}
          >
            Zápisky
          </Link>
          <Link
            href={isHome ? '#o-mne' : '/#o-mne'}
            className="hidden sm:inline-flex px-2.5 sm:px-3 py-1.5 rounded-full text-[13px] sm:text-[14px] font-medium text-neutral-600 hover:text-neutral-900 hover:bg-stone-100 transition-colors whitespace-nowrap"
          >
            O mne
          </Link>
          <Link
            href="/bitcoinova-skola"
            className={`px-2 sm:px-3 py-1.5 rounded-full text-[12.5px] sm:text-[14px] font-medium transition-colors whitespace-nowrap ${
              isBitcoinSchool
                ? 'text-neutral-900 bg-stone-100'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-stone-100'
            }`}
          >
            Bitcoinová škola
          </Link>
          <a
            href="#odber"
            onClick={scrollToSubscribe}
            className="ml-0.5 sm:ml-2 px-3 sm:px-5 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-[12.5px] sm:text-[14px] font-semibold tracking-[-0.01em] transition-colors whitespace-nowrap shrink-0"
          >
            Odoberať
          </a>
        </nav>
      </div>
    </header>
  )
}
