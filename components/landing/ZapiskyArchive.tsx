'use client'

import { useMemo, useState } from 'react'
import type { SubstackPost } from '@/lib/substack'
import PillSubscribeForm from './PillSubscribeForm'
import Reveal from '@/components/ui/Reveal'

interface ZapiskyArchiveProps {
  posts: SubstackPost[]
}

/**
 * Searchable archive of Dominik's Sunday essays with consolidated native subscription.
 */
export default function ZapiskyArchive({ posts }: ZapiskyArchiveProps) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q),
    )
  }, [posts, query])

  return (
    <main className="bg-white">
      <section id="odber" className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-12 sm:pt-16">
        <Reveal>
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <span>Nedeľník</span>
          </p>
          <h1 className="font-heading font-bold text-[36px] sm:text-[48px] leading-[1.06] tracking-[-0.03em] text-neutral-900 mb-4 max-w-[18ch]">
            Všetky nedeľné zápisky na jednom mieste.
          </h1>
          <p className="text-[17px] leading-[1.65] text-neutral-600 max-w-[56ch] mb-7">
            Krátke listy o peniazoch, modlitbe, tichu a živote mimo autopilota. Prihlás sa tu raz a nové vydanie ti príde každú nedeľu priamo do schránky.
          </p>

          <PillSubscribeForm inputId="zapisky-email-input" buttonText="Odoberať zápisky" />
          <p className="mt-3 text-[13px] text-stone-500">
            Potvrdíš jedným klikom v e-maile. Žiadne presmerovanie mimo môj web.
          </p>
        </Reveal>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-100 pt-8">
          <div className="text-[14px] font-medium text-stone-500">
            Zobrazených {filtered.length} z {posts.length} vydaní
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hľadať podľa témy alebo slova..."
            aria-label="Hľadať v archíve zápiskov"
            className="w-full sm:w-[300px] rounded-full border border-stone-200 focus:border-neutral-900 bg-white px-4 py-2.5 text-[14px] text-neutral-900 placeholder:text-stone-400 outline-none transition-colors"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 p-8 text-center text-[15px] text-neutral-600">
            Pre hľadaný výraz "{query}" som nenašiel žiadny zápisok.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((post, idx) => (
              <Reveal key={post.link} delayMs={Math.min(idx * 40, 200)}>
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
                        className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-500 mb-3.5"
                      >
                        {post.dateLabel}
                      </time>
                    )}
                    <h2 className="font-heading font-bold text-[21px] leading-[1.25] tracking-[-0.02em] text-neutral-900 mb-3">
                      {post.title}
                    </h2>
                    <p className="text-[15px] leading-[1.6] text-neutral-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-[13.5px] font-semibold text-neutral-900">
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
        )}
      </section>
    </main>
  )
}
