import type { SubstackPost } from '@/lib/substack'
import SiteHeader from './SiteHeader'
import PillSubscribeForm from './PillSubscribeForm'
import HeroStoryDeck from './HeroStoryDeck'
import KofolaInflationDemo from './KofolaInflationDemo'

interface LandingPageProps {
  posts: SubstackPost[]
}

const THESIS_PILLARS = [
  {
    num: '01',
    title: 'Vzťahy',
    body: 'Tri hodiny vedľa seba s mobilom v ruke nenahradia dvadsať minút, keď sa naozaj rozprávate.',
  },
  {
    num: '02',
    title: 'Viera',
    body: 'Keď hlavu od rána zaplníš cudzími správami, na ticho, modlitbu a vďačnosť nezostane miesto.',
  },
  {
    num: '03',
    title: 'Práca',
    body: 'Desať otvorených okien naraz vyzerá ako výkon. Na konci dňa však zostane len únava.',
  },
  {
    num: '04',
    title: 'Peniaze',
    body: 'Keď štát tlačí ďalšie eurá, tvoj uložený čas potichu stráca hodnotu. Kvalita je často menej, nie viac.',
  },
]

/**
 * Main minimalist personal website for dominikzazo.sk.
 */
export default function LandingPage({ posts }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <SiteHeader />

      <main>
        {/* 1. HERO */}
        <section id="odber" className="bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-12 lg:gap-16 items-center">
              {/* Vľavo: nadpis, 2 krátke odseky a inline pill odber */}
              <div>
                <h1 className="font-heading font-bold text-[40px] sm:text-[50px] lg:text-[56px] leading-[1.05] tracking-[-0.03em] text-neutral-900 mb-7 max-w-[16ch]">
                  Inflácia nie je len v peniazoch.
                </h1>

                <div className="space-y-4 text-[18px] sm:text-[20px] leading-[1.6] text-neutral-600 max-w-[54ch] mb-9">
                  <p>
                    Ahoj, som Dominik. Študujem ekonómiu, venujem sa Bitcoinu a učím sa žiť pomalšie.
                  </p>
                  <p>
                    Raz za týždeň posielam nedeľné zápisky ku káve. Píšem v nich o peniazoch, modlitbe, tichu a obyčajnom živote mimo autopilota.
                  </p>
                </div>

                <PillSubscribeForm inputId="hero-email-input" buttonText="Odoberať zápisky" />

                <p className="mt-3.5 text-[13px] text-stone-500">
                  Chodí v nedeľu. Odhlásiš sa jedným klikom.
                </p>
              </div>

              {/* Vpravo: interaktívny balíček kapitol Dominikovej cesty */}
              <HeroStoryDeck />
            </div>
          </div>
        </section>

        {/* 2. HLAVNÁ MYŠLIENKA - TMAVÁ SEKCIA */}
        <section className="bg-[#0a0a0b] text-white py-20 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-end">
              <div>
                <h2 className="font-heading font-bold text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] text-white max-w-[19ch]">
                  Čo má spoločné inflácia, tvoj čas a džbán Kofoly?
                </h2>
              </div>

              <p className="text-[17px] leading-[1.65] text-zinc-400 max-w-[54ch]">
                Naleješ poctivý pohár do veľkého džbánu a doleješ litrom vody. Zrazu máš plný stôl, ale chuť je preč. Presne tak isto funguje inflácia všade tam, kde nežijeme vedome.
              </p>
            </div>

            <KofolaInflationDemo />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {THESIS_PILLARS.map((card) => (
                <article
                  key={card.num}
                  className="rounded-[18px] border border-zinc-800 hover:border-zinc-500 transition-colors p-6"
                >
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="font-heading font-bold text-[20px] tracking-[-0.02em] text-white">
                      {card.title}
                    </h3>
                    <span className="text-[12px] font-semibold text-zinc-500 tabular-nums">
                      {card.num}
                    </span>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-zinc-400">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. NAJNOVŠIE ZÁPISKY */}
        <section id="zapisky" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="font-heading font-bold text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] text-neutral-900 max-w-[24ch]">
                  Ako si ten pokoj a hodnotu postrážiť? Píšem o tom každú nedeľu.
                </h2>
                <p className="mt-3 text-[17px] text-neutral-600 max-w-[58ch]">
                  Žiadne hotové návody na život. Skôr úprimné zápisky zo štúdia ekonómie, z vlaku či od kávy - občas k veci a občas aj s odbočkou a trochou vaty :)
                </p>
              </div>

              <a
                href="https://dominikzazo.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-neutral-900 hover:text-neutral-600 transition-colors whitespace-nowrap"
              >
                <span>Všetky články na Substacku</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <a
                  key={post.link}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-stone-200 hover:border-neutral-900 bg-white p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    {post.dateLabel && (
                      <time
                        dateTime={post.publishedAt}
                        className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-4"
                      >
                        {post.dateLabel}
                      </time>
                    )}
                    <h3 className="font-heading font-bold text-[21px] leading-[1.25] tracking-[-0.02em] text-neutral-900 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.6] text-neutral-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-stone-100 flex items-center justify-between text-[13.5px] font-semibold text-neutral-900">
                    <span>Čítať zápisok</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 4. KTO ZA TÝM STOJÍ */}
        <section id="o-mne" className="bg-white py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-12 lg:gap-16 items-center">
              <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
                <img
                  src="/images/dominik-about.jpg"
                  alt="Dominik Žažo pri fotení s provizórnou odrazkou"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-[center_30%]"
                />
              </div>

              <div>
                <h2 className="font-heading font-bold text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] text-neutral-900 mb-7">
                  Kto ti tie nedeľné zápisky vlastne píše.
                </h2>

                <div className="space-y-4 text-[17px] leading-[1.68] text-neutral-600 max-w-[56ch]">
                  <p>
                    Mám 23 rokov a študujem aplikovanú ekonómiu na FSEV UK v Bratislave. Zaujíma ma, ako fungujú peniaze v štáte a ako prežiť obyčajný týždeň v pokoji a vďačnosti.
                  </p>
                  <p>
                    Keď nesedím nad školou alebo článkami, pravdepodobne cestujem vlakom, hrám volejbal, som v spoločenstve ZMM alebo sedím pri filtrovanej káve s blízkymi.
                  </p>
                  <p>(A ako už vieš, nedám dopustiť na čapovanú Kofolu. Neriedenú :)</p>
                </div>

                {/* Anti-inflačné CTA do Bitcoinovej školy */}
                <div className="mt-8 rounded-2xl border border-stone-200 bg-stone-50/80 p-6 sm:p-7">
                  <h3 className="font-heading font-bold text-[21px] sm:text-[23px] leading-[1.2] tracking-[-0.02em] text-neutral-900 mb-2.5">
                    Nechceš, aby ti inflácia riedila úspory rovnako ako tú Kofolu?
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-neutral-600 mb-5">
                    Zápisky píšem pre kľud v hlave. V Bitcoinovej škole zas riešime prax. Ukážem ti, ako si cez Bitcoin uchrániť úspory pred infláciou a bezpečne nastaviť vlastnú peňaženku bez strachu, že spravíš chybu.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="https://bitcoinovaskola.sk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white px-6 py-3 text-[14px] font-semibold transition-colors"
                    >
                      <span>Pozrieť Bitcoinovú školu</span>
                      <span aria-hidden="true">→</span>
                    </a>

                    <a
                      href="mailto:ahoj@dominikzazo.sk"
                      className="text-[14px] font-semibold text-neutral-600 hover:text-neutral-900 transition-colors underline underline-offset-4 decoration-stone-300 hover:decoration-neutral-900"
                    >
                      Napíš mi správu
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. FOOTER */}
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
              <a
                href="https://bitcoinovaskola.sk"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Bitcoinová škola
              </a>
              <a
                href="mailto:ahoj@dominikzazo.sk"
                className="hover:text-white transition-colors"
              >
                Napíš mi
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
