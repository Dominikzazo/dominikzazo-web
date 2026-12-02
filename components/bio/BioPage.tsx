'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { SubstackPost } from '@/lib/substack'
import { BIO_PROFILE, CAROUSEL_LINKS, RECOMMENDED_CREATORS } from '@/lib/bio-links'
import PillSubscribeForm from '@/components/landing/PillSubscribeForm'

interface BioPageProps {
  posts: SubstackPost[]
}

/**
 * Minimalist mobile-first link-in-bio page aligned with dominikzazo.sk design language.
 */
export default function BioPage({ posts }: BioPageProps) {
  const [creatorsOpen, setCreatorsOpen] = useState(false)

  const latestPost = posts[0]
  const morePosts = posts.slice(1, 4)
  const activeCarouselLinks = CAROUSEL_LINKS.filter((item) => item.active !== false)

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <main className="max-w-[460px] mx-auto px-5 pt-10 pb-14 sm:pt-14 sm:pb-20">
        {/* 1. PROFILOVÁ HLAVIČKA */}
        <header className="flex flex-col items-center text-center">
          <div className="w-[88px] h-[88px] rounded-full overflow-hidden border border-stone-200 mb-5 bg-stone-50">
            <img
              src={BIO_PROFILE.avatar}
              alt={BIO_PROFILE.avatarAlt}
              width={88}
              height={88}
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="font-heading font-bold text-[28px] sm:text-[32px] leading-[1.1] tracking-[-0.03em] text-neutral-900">
            {BIO_PROFILE.name}
          </h1>

          <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.6] text-neutral-600 max-w-[36ch]">
            {BIO_PROFILE.tagline}
          </p>

          {/* Inline Substack odber v rovnakom pill štýle ako hlavný web */}
          <div className="w-full mt-7 text-left">
            <PillSubscribeForm inputId="bio-email-input" buttonText="Odoberať" />
            <p className="mt-2.5 text-center text-[12.5px] text-stone-500">
              Chodí v nedeľu. Odhlásiš sa jedným klikom.
            </p>
          </div>
        </header>

        {/* 2. POSLEDNÝ TEXT ZO SUBSTACKU (KONTRASTNÁ TMAVÁ KARTA) */}
        {latestPost && (
          <section aria-labelledby="bio-latest-heading" className="mt-9">
            <a
              href={latestPost.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl bg-[#0a0a0b] text-white border border-zinc-800 hover:border-zinc-500 transition-colors p-6"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-400">
                  Posledný zápisok
                </span>
                {latestPost.dateLabel && (
                  <time
                    dateTime={latestPost.publishedAt}
                    className="text-[11px] font-medium text-zinc-500"
                  >
                    {latestPost.dateLabel}
                  </time>
                )}
              </div>

              <h2
                id="bio-latest-heading"
                className="font-heading font-bold text-[20px] sm:text-[21px] leading-[1.25] tracking-[-0.02em] text-white"
              >
                {latestPost.title}
              </h2>

              {latestPost.excerpt && (
                <p className="mt-2.5 text-[14.5px] leading-[1.55] text-zinc-400 line-clamp-2">
                  {latestPost.excerpt}
                </p>
              )}

              <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white">
                <span>Čítať na Substacku</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </div>
            </a>
          </section>
        )}

        {/* 3. ODKAZY Z KARUSELOV (OPERATÍVNY BLOK) */}
        <section aria-labelledby="bio-carousel-heading" className="mt-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2
              id="bio-carousel-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-500"
            >
              Spomínané v karuseloch
            </h2>
          </div>

          <div className="space-y-3">
            {activeCarouselLinks.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-stone-200 hover:border-neutral-900 bg-white px-5 py-4 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {item.badge && (
                      <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-stone-500 mb-1.5">
                        {item.badge}
                      </span>
                    )}
                    <div className="font-heading font-bold text-[17px] leading-[1.3] tracking-[-0.015em] text-neutral-900">
                      {item.title}
                    </div>
                    {item.subtitle && (
                      <p className="mt-1 text-[14px] leading-[1.5] text-neutral-600">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 mt-0.5 text-[16px] text-stone-400 group-hover:text-neutral-900 transition-colors"
                  >
                    ↗
                  </span>
                </div>
              </a>
            ))}

            {/* Rozbaľovací zoznam odporúčaných tvorcov */}
            {RECOMMENDED_CREATORS.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white overflow-hidden transition-colors hover:border-stone-300">
                <button
                  type="button"
                  onClick={() => setCreatorsOpen((prev) => !prev)}
                  aria-expanded={creatorsOpen}
                  aria-controls="bio-creators-panel"
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <div>
                    <div className="font-heading font-bold text-[17px] leading-[1.3] tracking-[-0.015em] text-neutral-900">
                      Koho sledovať (ekonómia a Bitcoin)
                    </div>
                    <p className="mt-0.5 text-[13.5px] text-neutral-600">
                      {RECOMMENDED_CREATORS.length} overených tvorcov z posledného článku
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full border border-stone-200 text-[13px] text-neutral-700 transition-transform duration-200 ${
                      creatorsOpen ? 'rotate-180 bg-neutral-900 text-white border-neutral-900' : ''
                    }`}
                  >
                    ↓
                  </span>
                </button>

                {creatorsOpen && (
                  <div
                    id="bio-creators-panel"
                    className="border-t border-stone-100 divide-y divide-stone-100 px-5"
                  >
                    {RECOMMENDED_CREATORS.map((creator) => (
                      <div
                        key={creator.name}
                        className="py-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-[14.5px] font-semibold text-neutral-900 truncate">
                            {creator.name}
                          </div>
                          {creator.topic && (
                            <div className="text-[12.5px] text-stone-500">{creator.topic}</div>
                          )}
                        </div>

                        <div className="shrink-0 flex items-center gap-1.5">
                          {creator.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full border border-stone-200 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white px-3 py-1 text-[12px] font-medium text-neutral-700 transition-colors"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 4. ĎALŠIE ZÁPISKY ZO SUBSTACKU */}
        {morePosts.length > 0 && (
          <section aria-labelledby="bio-articles-heading" className="mt-9">
            <div className="flex items-center justify-between mb-3 px-1">
              <h2
                id="bio-articles-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-500"
              >
                Staršie zápisky
              </h2>
              <a
                href="https://dominikzazo.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12.5px] font-semibold text-neutral-900 hover:text-neutral-600 transition-colors"
              >
                Všetky →
              </a>
            </div>

            <div className="space-y-2.5">
              {morePosts.map((post) => (
                <a
                  key={post.link}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-stone-200 hover:border-neutral-900 bg-white px-5 py-4 transition-colors"
                >
                  {post.dateLabel && (
                    <time
                      dateTime={post.publishedAt}
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-stone-500 mb-1.5"
                    >
                      {post.dateLabel}
                    </time>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading font-bold text-[16px] leading-[1.3] tracking-[-0.015em] text-neutral-900">
                      {post.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[15px] text-stone-400 group-hover:text-neutral-900 group-hover:translate-x-0.5 transition-all"
                    >
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 5. MINIMALISTICKÝ FOOTER S PREKLIKOM NA HLAVNÝ WEB */}
        <footer className="mt-10 pt-6 border-t border-stone-100 flex items-center justify-between gap-4 text-[13px] text-stone-500">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            <span>dominikzazo.sk</span>
            <span aria-hidden="true">→</span>
          </Link>
          <span>© 2026 Dominik Žažo</span>
        </footer>
      </main>
    </div>
  )
}
