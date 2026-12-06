import Link from 'next/link'
import PillSubscribeForm from './PillSubscribeForm'

/**
 * Shared dark footer for dominikzazo.sk personal pages and Bitcoinová škola.
 */
export default function SiteFooter() {
  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12">
          <div>
            <div className="font-heading font-bold text-[26px] sm:text-[30px] tracking-[-0.03em] text-white">
              Dominik Žažo
            </div>
            <p className="mt-2 text-[15px] text-neutral-400 max-w-[42ch]">
              Nedeľník (Ako) Žiť uvedomelý život.
            </p>
          </div>

          <PillSubscribeForm
            variant="dark"
            inputId="footer-email-input"
            buttonText="Odoberať"
          />
        </div>

        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] text-neutral-400">
          <p>© 2026 Dominik Žažo</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://dominikzazo.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Substack
            </a>
            <a
              href="https://www.instagram.com/dominik.zazo"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <Link href="/bitcoinova-skola" className="hover:text-white transition-colors">
              Bitcoinová škola
            </Link>
            <Link href="/bitcoinova-skola#konzultacia" className="hover:text-white transition-colors">
              Napíš mi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
