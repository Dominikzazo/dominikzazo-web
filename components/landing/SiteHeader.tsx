'use client'

/**
 * Sticky minimalist navigation bar with direct anchor links and subscribe CTA.
 */
export default function SiteHeader() {
  function scrollToSubscribe(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const target = document.getElementById('odber')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => {
      document.getElementById('hero-email-input')?.focus({ preventScroll: true })
    }, 350)
  }

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#"
          className="font-inter font-bold text-[15px] sm:text-[16px] tracking-[-0.025em] text-neutral-900 whitespace-nowrap"
        >
          Dominik Žažo
        </a>

        <nav aria-label="Hlavná navigácia" className="flex items-center gap-0.5 sm:gap-2">
          <a
            href="#zapisky"
            className="px-2 sm:px-3 py-1.5 rounded-full text-[13px] sm:text-[14px] font-medium text-neutral-600 hover:text-neutral-900 hover:bg-stone-100 transition-colors whitespace-nowrap"
          >
            Zápisky
          </a>
          <a
            href="#o-mne"
            className="px-2 sm:px-3 py-1.5 rounded-full text-[13px] sm:text-[14px] font-medium text-neutral-600 hover:text-neutral-900 hover:bg-stone-100 transition-colors whitespace-nowrap"
          >
            O mne
          </a>
          <a
            href="https://bitcoinovaskola.sk"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex px-3 py-1.5 rounded-full text-[14px] font-medium text-neutral-600 hover:text-neutral-900 hover:bg-stone-100 transition-colors whitespace-nowrap"
          >
            Bitcoinová škola
          </a>
          <a
            href="#odber"
            onClick={scrollToSubscribe}
            className="ml-1 sm:ml-2 px-3.5 sm:px-5 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] sm:text-[14px] font-semibold tracking-[-0.01em] transition-colors whitespace-nowrap"
          >
            Odoberať
          </a>
        </nav>
      </div>
    </header>
  )
}
