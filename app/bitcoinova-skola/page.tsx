import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/landing/SiteHeader'
import SiteFooter from '@/components/landing/SiteFooter'
import PillSubscribeForm from '@/components/landing/PillSubscribeForm'
import ConsultationForm from '@/components/bitcoinova-skola/ConsultationForm'
import TimeAndInflationStory from '@/components/bitcoinova-skola/TimeAndInflationStory'
import Reveal from '@/components/ui/Reveal'
import { YOUTUBE_COURSE_URL } from '@/lib/bitcoinova-skola/quiz-engine'
import { ANTI_REVIEWS, VERIFIED_REVIEWS } from '@/lib/bitcoinova-skola/reviews'

export const metadata: Metadata = {
  title: 'Bitcoinová škola · Dominik Žažo',
  description:
    'Bitcoin ako lepšie peniaze bez hype a dogiem. Prepojenie času a inflácie, krátky 90-sekundový kvíz a bezplatný 30-minútový hovor.',
}

const APPROACH_PATHS = [
  {
    num: '01',
    title: 'Nákup cez burzu',
    pros: 'Začneš za pár minút. Prostredie vyzerá podobne ako tvoja banka v mobile.',
    risks:
      'Odfotíš im občiansky preukaz a nechávaš u nich osobné dáta. Kým Bitcoin nepošleš preč, reálne ho nedržíš ty, ale burza.',
  },
  {
    num: '02',
    title: 'Pravidelné sporenie',
    pros: 'Nastavíš si pevný rytmus a neriešiš grafy ani emócie. Nákup vie smerovať rovno do tvojej peňaženky.',
    risks:
      'Väčšinou stále overuješ identitu. Pri veľmi malých sumách si treba postrážiť poplatky pri výbere.',
  },
  {
    num: '03',
    title: 'Vlastná peňaženka a nákup bez dokladov',
    pros: 'Nikde neposielaš fotku občianskeho preukazu. Kľúče od svojich úspor máš len ty doma.',
    risks:
      'Prvé nastavenie trvá o chvíľu dlhšie. Ak stratíš papierovú zálohu (seed phrase), nikto na infolinke ti heslo neobnoví.',
  },
]

export default function BitcoinovaSkolaPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <SiteHeader />

      <main>
        {/* a) OSOBNÝ ÚVOD */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-12 lg:gap-16 items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-brand mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                  <span>Bitcoinová škola</span>
                </p>

                <h1 className="font-heading font-bold text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.06] tracking-[-0.03em] text-neutral-900 mb-7 max-w-[17ch]">
                  Bitcoin držím preto, že sú to lepšie peniaze.
                </h1>

                <div className="space-y-4 text-[17.5px] sm:text-[19px] leading-[1.65] text-neutral-600 max-w-[54ch] mb-9">
                  <p>
                    Väčšina ľudí sa za ním naháňa kvôli rýchlemu zisku.
                  </p>
                  <p>
                    Mne dáva zmysel z iného dôvodu. Mení pohľad na čas, šetrenie a slobodu bez slepého spoliehania sa na banky a vlády.
                  </p>
                  <p>
                    Neukazujem jednu správnu cestu, lebo taká neexistuje. Chcem ti dať čistý prehľad plusov aj rizík, aby si každé rozhodnutie urobil informovane sám.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/bitcoinova-skola/kviz"
                    className="inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white px-7 py-3.5 text-[15px] font-semibold transition-colors"
                  >
                    <span>Spustiť krátky kvíz (90 sekúnd)</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <a
                    href="#konzultacia"
                    className="px-4 py-3 text-[14.5px] font-semibold text-neutral-700 hover:text-neutral-900 underline underline-offset-4 decoration-stone-300 hover:decoration-neutral-900 transition-colors"
                  >
                    Bezplatný 30-minútový hovor
                  </a>
                </div>

                <p className="mt-4 text-[13.5px] text-stone-500">
                  7 klikacích otázok. Hneď uvidíš možnosti pre svoju situáciu.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
                <img
                  src="/images/dominik-portrait.jpg"
                  alt="Dominik Žažo"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* b) PREPOJENIE ČASU, PRÁCE A INFLÁCIE (INTERAKTÍVNY GRAF EUROSTAT) */}
        <TimeAndInflationStory />

        {/* c) MÔJ PRÍSTUP: FÉROVÝ PREHĽAD MOŽNOSTÍ */}
        <section className="bg-[#0a0a0b] text-white py-20 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-end mb-12">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand mb-3">
                    Môj prístup
                  </p>
                  <h2 className="font-heading font-bold text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] text-white max-w-[18ch]">
                    Tri spôsoby, ako ľudia Bitcoin riešia.
                  </h2>
                </div>

                <p className="text-[17px] leading-[1.65] text-zinc-400 max-w-[52ch]">
                  Každá cesta má niečo za niečo. Nerozhodujem za teba. Dôležité je vedieť dopredu, aké výhody aj riziká si vyberáš.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {APPROACH_PATHS.map((item, idx) => (
                <Reveal key={item.num} delayMs={idx * 70}>
                  <article className="h-full rounded-[20px] border border-zinc-800 hover:border-zinc-600 transition-colors p-7 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <h3 className="font-heading font-bold text-[21px] tracking-[-0.02em] text-white">
                          {item.title}
                        </h3>
                        <span className="text-[12px] font-semibold text-zinc-500 tabular-nums">
                          {item.num}
                        </span>
                      </div>

                      <div className="space-y-4 text-[15px] leading-[1.6]">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400 mb-1">
                            Plusy
                          </p>
                          <p className="text-zinc-300">{item.pros}</p>
                        </div>

                        <div className="pt-3 border-t border-zinc-800/90">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-1">
                            Riziká
                          </p>
                          <p className="text-zinc-400">{item.risks}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={120}>
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
                <p className="text-[15.5px] text-zinc-300">
                  Nevieš, ktorá možnosť sedí na tvoj rozpočet a vzťah k súkromiu?
                </p>
                <Link
                  href="/bitcoinova-skola/kviz"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white px-6 py-3 text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Zistiť v 90-sekundovom kvíze</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* d) ANTIRECENZIE: REÁLNA CENA CHÝB Z MOJEJ SCHRÁNKY */}
        <section id="antirecenzie" className="bg-stone-50/90 py-20 sm:py-24 border-b border-stone-200/80">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-end mb-12">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-red-600 mb-3">
                    Reálne správy z môjho e-mailu
                  </p>
                  <h2 className="font-heading font-bold text-[30px] sm:text-[38px] leading-[1.12] tracking-[-0.03em] text-neutral-900 max-w-[20ch]">
                    Čo stojí jedna chyba, keď to ľudia skúšajú naslepo.
                  </h2>
                </div>

                <p className="text-[16.5px] leading-[1.65] text-neutral-600 max-w-[52ch]">
                  Toto nie sú vymyslené strašiaky z internetu. Sú to skutočné správy bez mien, ktoré mi ľudia poslali, až keď bolo neskoro alebo si nevedeli rady.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ANTI_REVIEWS.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <article className="h-full rounded-[24px] border border-red-200/80 bg-white p-6 sm:p-7 shadow-[0_14px_36px_-18px_rgba(220,38,38,0.18)] flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center rounded-full bg-red-50 border border-red-200/70 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-red-700">
                          {item.tag}
                        </span>
                        <span className="text-[12.5px] text-stone-400">{item.context}</span>
                      </div>

                      <h3 className="font-heading font-bold text-[20px] leading-[1.2] tracking-[-0.02em] text-neutral-900 mb-4">
                        {item.title}
                      </h3>

                      {/* Zaoblený výstrižok reálnej správy so zamazaným odosielateľom */}
                      <div className="rounded-2xl border border-stone-200/90 bg-stone-50/90 p-4 sm:p-5 shadow-inner">
                        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-200/80 text-[12px]">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-[11px] font-bold shrink-0">
                              @
                            </span>
                            <span
                              aria-label="Skrytý odosielateľ"
                              className="font-mono text-stone-500 blur-[3.5px] select-none truncate"
                            >
                              {item.blurredSender}
                            </span>
                          </div>
                          <span className="text-[11px] text-stone-400 shrink-0 truncate max-w-[160px]">
                            {item.subject}
                          </span>
                        </div>
                        <p className="text-[15px] leading-[1.65] text-neutral-800">{item.quote}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* e) OVERENÉ RECENZIE */}
        <section id="recenzie" className="bg-white py-20 sm:py-24 border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="mb-12">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-emerald-700 mb-3">
                  Overené recenzie
                </p>
                <h2 className="font-heading font-bold text-[30px] sm:text-[38px] leading-[1.12] tracking-[-0.03em] text-neutral-900 max-w-[22ch]">
                  A takto vyzerá, keď si to prejdeme spolu.
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {VERIFIED_REVIEWS.map((review, idx) => (
                <Reveal key={review.id} delayMs={Math.min(idx * 55, 220)}>
                  <article className="h-full rounded-[24px] border border-emerald-200/80 bg-white p-5 sm:p-6 shadow-[0_14px_36px_-18px_rgba(16,185,129,0.2)] flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      {review.screenshot ? (
                        <div className="overflow-hidden rounded-2xl border border-neutral-800/80 bg-[#18191a] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)]">
                          <img
                            src={review.screenshot}
                            alt={review.screenshotAlt ?? review.name}
                            loading="lazy"
                            className="w-full h-auto block"
                          />
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4 sm:p-5">
                          {review.blurredHandle && (
                            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-emerald-200/60 text-[12px]">
                              <span
                                aria-label="Skrytý e-mail"
                                className="font-mono text-stone-500 blur-[3.5px] select-none truncate"
                              >
                                {review.blurredHandle}
                              </span>
                              {review.dateLabel && (
                                <span className="text-[11px] text-emerald-700/80 shrink-0">
                                  {review.dateLabel}
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-[15px] leading-[1.65] text-neutral-800">{review.quote}</p>
                        </div>
                      )}

                      <p className="text-[15px] font-medium leading-[1.5] text-neutral-900 px-1">
                        {review.highlight}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center text-[11.5px] font-bold text-emerald-800 shrink-0">
                          {review.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[14px] font-semibold text-neutral-900 truncate">
                            {review.name}
                          </div>
                          <div className="text-[12px] text-emerald-700 truncate">{review.source}</div>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 text-[12px] font-bold shrink-0"
                      >
                        ✓
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* e) NENÚTENÁ 1:1 KONZULTÁCIA + YOUTUBE KURZ & NEWSLETTER */}
        <section id="konzultacia" className="bg-stone-50/80 py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
              <Reveal>
                <div className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-9">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand mb-3">
                    Bezplatný 30-minútový hovor
                  </p>
                  <h2 className="font-heading font-bold text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.03em] text-neutral-900 mb-4">
                    Chceš si svoju situáciu prebrať osobne?
                  </h2>
                  <div className="space-y-3 text-[15.5px] leading-[1.65] text-neutral-600 mb-7">
                    <p>
                      Popri škole a práci si každý mesiac nechávam pár miest na bezplatný 30-minútový hovor.
                    </p>
                    <p>
                      Nie je to predajný telefonát. Normálne prejdeme tvoje otázky, porovnáme možnosti a ujasníš si prvé kroky s istotou.
                    </p>
                  </div>

                  <ConsultationForm />
                </div>
              </Reveal>

              <div className="space-y-6">
                <Reveal delayMs={70}>
                  <div className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-8">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-2">
                      Zadarmo na jedno poobedie
                    </p>
                    <h3 className="font-heading font-bold text-[22px] leading-[1.2] tracking-[-0.02em] text-neutral-900 mb-2.5">
                      Radšej si najprv pozrieš základy sám?
                    </h3>
                    <p className="text-[15px] leading-[1.65] text-neutral-600 mb-5">
                      Natočil som krátky video kurz Úvod do Bitcoinu na YouTube. Bez registrácie, pokojne vlastným tempom.
                    </p>
                    <a
                      href={YOUTUBE_COURSE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-stone-300 hover:border-neutral-900 bg-white px-5 py-2.5 text-[14px] font-semibold text-neutral-900 transition-colors"
                    >
                      <span>Pozrieť YouTube kurz</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </Reveal>

                <Reveal delayMs={120}>
                  <div id="odber" className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-8">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-2">
                      Nedeľné zápisky
                    </p>
                    <h3 className="font-heading font-bold text-[22px] leading-[1.2] tracking-[-0.02em] text-neutral-900 mb-2.5">
                      Ostaňme v kontakte raz za týždeň.
                    </h3>
                    <p className="text-[15px] leading-[1.65] text-neutral-600 mb-5">
                      Každú nedeľu posielam krátke zápisky ku káve o peniazoch, čase a pokojnejšom živote.
                    </p>
                    <PillSubscribeForm inputId="bs-email-input" buttonText="Odoberať zápisky" />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
