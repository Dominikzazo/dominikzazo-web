import Link from 'next/link'
import type { SubstackPost } from '@/lib/substack'
import { VERIFIED_REVIEWS } from '@/lib/bitcoinova-skola/reviews'
import Reveal from '@/components/ui/Reveal'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import PillSubscribeForm from './PillSubscribeForm'
import HeroStoryDeck from './HeroStoryDeck'
import KofolaInflationDemo from './KofolaInflationDemo'

interface LandingPageProps {
  posts: SubstackPost[]
}

const LIFE_PILLARS = [
  {
    num: '01',
    title: 'Viera',
    body: 'Keď hlavu od rána zaplníš cudzími správami, na ticho, modlitbu a vďačnosť nezostane miesto.',
  },
  {
    num: '02',
    title: 'Vzťahy',
    body: 'Tri hodiny vedľa seba s mobilom v ruke nenahradia dvadsať minút, keď sa naozaj rozprávate.',
  },
  {
    num: '03',
    title: 'Práca a štúdium',
    body: 'Desať otvorených okien naraz vyzerá ako výkon. Na konci dňa však zostane len únava.',
  },
  {
    num: '04',
    title: 'Peniaze a Bitcoin',
    body: 'Keď štát tlačí ďalšie eurá, tvoj uložený čas potichu stráca hodnotu. Preto spoznávam lepšie peniaze.',
    href: '/bitcoinova-skola',
    linkLabel: 'Prejsť do Bitcoinovej školy →',
  },
]

const PREVIEW_REVIEWS = [VERIFIED_REVIEWS[0], VERIFIED_REVIEWS[1], VERIFIED_REVIEWS[4]]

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
              <div>
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                  <span>Nedeľník o peniazoch, čase a pokoji</span>
                </p>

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
                  Chodí v nedeľu priamo z môjho webu. Odhlásiš sa jedným klikom.
                </p>
              </div>

              <HeroStoryDeck />
            </div>
          </div>
        </section>

        {/* 2. HLAVNÁ MYŠLIENKA - TMAVÁ SEKCIA VENOVANÁ KOFOLOVEJ METAFÓRE */}
        <section className="bg-[#0a0a0b] text-white py-20 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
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
            </Reveal>

            <KofolaInflationDemo />
          </div>
        </section>

        {/* 3. ŠTYRI PILIERE V PORADÍ SKUTOČNÝCH PRIORÍT */}
        <section className="bg-white py-20 sm:py-24 border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand mb-3">
                    Štyri piliere
                  </p>
                  <h2 className="font-heading font-bold text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] text-neutral-900 max-w-[20ch]">
                    Kde si tú poctivú chuť strážim ja.
                  </h2>
                </div>

                <p className="text-[16.5px] leading-[1.6] text-neutral-600 max-w-[44ch]">
                  Keď z týchto štyroch oblastí uberieš zbytočný šum, vráti sa do nich hĺbka a pokoj.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {LIFE_PILLARS.map((card, idx) => (
                <Reveal key={card.num} delayMs={idx * 70}>
                  <article className="h-full rounded-[18px] border border-stone-200 hover:border-neutral-900 transition-colors p-6 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <h3 className="font-heading font-bold text-[20px] tracking-[-0.02em] text-neutral-900">
                          {card.title}
                        </h3>
                        <span className="text-[12px] font-semibold text-stone-400 tabular-nums">
                          {card.num}
                        </span>
                      </div>
                      <p className="text-[15px] leading-[1.6] text-neutral-600">{card.body}</p>
                    </div>

                    {card.href && (
                      <div className="mt-5 pt-4 border-t border-stone-100">
                        <Link
                          href={card.href}
                          className="text-[13.5px] font-semibold text-brand hover:text-brand-hover transition-colors"
                        >
                          {card.linkLabel}
                        </Link>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. NAJNOVŠIE ZÁPISKY */}
        <section id="zapisky" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                <div>
                  <h2 className="font-heading font-bold text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] text-neutral-900 max-w-[24ch]">
                    Ako si ten pokoj a hodnotu postrážiť? Píšem o tom každú nedeľu.
                  </h2>
                  <p className="mt-3 text-[17px] text-neutral-600 max-w-[58ch]">
                    Žiadne hotové návody na život. Skôr úprimné zápisky zo štúdia ekonómie, z vlaku či od kávy - občas k veci a občas aj s odbočkou a trochou vaty :)
                  </p>
                </div>

                <Link
                  href="/zapisky"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-neutral-900 hover:text-brand transition-colors whitespace-nowrap"
                >
                  <span>Všetky zápisky v archíve</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post, idx) => (
                <Reveal key={post.link} delayMs={idx * 70}>
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group h-full rounded-2xl border border-stone-200 hover:border-neutral-900 bg-white p-7 flex flex-col justify-between transition-colors"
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
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. KTO ZA TÝM STOJÍ + UKÁŽKA OVERENÝCH RECENZIÍ */}
        <section id="o-mne" className="bg-white py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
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
                      Zápisky píšem pre kľud v hlave. V Bitcoinovej škole zas riešime prax. Sprav si krátky 90-sekundový kvíz a zisti, aká cesta ti sedí, alebo sa mi ozvi na bezplatný 30-minútový hovor.
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href="/bitcoinova-skola"
                        className="inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white px-6 py-3 text-[14px] font-semibold transition-colors"
                      >
                        <span>Pozrieť Bitcoinovú školu</span>
                        <span aria-hidden="true">→</span>
                      </Link>

                      <Link
                        href="/bitcoinova-skola#konzultacia"
                        className="text-[14px] font-semibold text-neutral-600 hover:text-neutral-900 transition-colors underline underline-offset-4 decoration-stone-300 hover:decoration-neutral-900"
                      >
                        Požiadať o 30-minútový hovor
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Recenzie ľudí z praxe priamo pod O mne */}
            <Reveal delayMs={80}>
              <div className="mt-16 pt-14 border-t border-stone-100">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-2">
                      Overené recenzie
                    </p>
                    <h3 className="font-heading font-bold text-[24px] sm:text-[28px] tracking-[-0.02em] text-neutral-900">
                      Čo hovoria ľudia, s ktorými som to prechádzal.
                    </h3>
                  </div>

                  <Link
                    href="/bitcoinova-skola#recenzie"
                    className="text-[14px] font-semibold text-neutral-900 hover:text-brand transition-colors whitespace-nowrap"
                  >
                    Všetkých {VERIFIED_REVIEWS.length} recenzií →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {PREVIEW_REVIEWS.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between gap-4"
                    >
                      <p className="text-[14.5px] leading-[1.65] text-neutral-700">{review.quote}</p>
                      <div className="pt-3 border-t border-stone-100 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full border border-stone-200 bg-stone-50 flex items-center justify-center text-[11.5px] font-bold text-neutral-900 shrink-0">
                          {review.initials}
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-neutral-900">
                            {review.name}
                          </div>
                          <div className="text-[12px] text-stone-500">{review.source}</div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
