'use client'

import { useEffect, useState } from 'react'

interface StoryChapter {
  id: string
  pill: string
  caption: string
  src: string
  alt: string
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'kopce',
    pill: 'Na kopci',
    caption: 'Keď vypnem notebook a vybehnem si vyvetrať hlavu.',
    src: '/images/dominik-portrait.jpg',
    alt: 'Dominik Žažo pri západe slnka v horách',
  },
  {
    id: 'chemex',
    pill: 'Ranný Chemex',
    caption: 'Ráno najprv filtrovaná káva a Žurnál. Telefón počká.',
    src: '/uploads/IMG_1978_3.JPG',
    alt: 'Ranná filtrovaná káva cez Chemex',
  },
  {
    id: 'zmm',
    pill: 'Rím a ZMM',
    caption: 'Spoločenstvo, viera a moja obľúbená havajská košeľa :)',
    src: '/images/dominik-rim.jpg',
    alt: 'Dominik s priateľom v Ríme v havajskej košeli',
  },
  {
    id: 'cesty',
    pill: 'V horách',
    caption: 'Najlepšie rozhovory máme vždy tam, kde vypadne signál.',
    src: '/images/dominik-hory.jpg',
    alt: 'Turistika v horách',
  },
]

/**
 * Interactive tactile photo deck that deals Dominik's story chapters on arrival.
 */
export default function HeroStoryDeck() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(prefersReduced)

    if (prefersReduced) {
      setMounted(true)
      return
    }

    const raf = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_CHAPTERS.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion])

  function selectChapter(index: number) {
    setActiveIndex(index)
    setPaused(true)
  }

  function nextChapter() {
    setActiveIndex((prev) => (prev + 1) % STORY_CHAPTERS.length)
    setPaused(true)
  }

  return (
    <div
      className="mx-auto w-full max-w-[430px] pt-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative">
        {/* Zadné karty v balíčku pre hmatateľnú hĺbku */}
        {STORY_CHAPTERS.map((chapter, idx) => {
          const offset = (idx - activeIndex + STORY_CHAPTERS.length) % STORY_CHAPTERS.length
          if (offset === 0 || offset === 3) return null

          const backClass =
            offset === 1
              ? 'translate-x-3 -translate-y-2.5 rotate-[2.5deg] scale-[0.96] opacity-90 z-10'
              : '-translate-x-3 -translate-y-4 -rotate-[2.2deg] scale-[0.92] opacity-75 z-0'

          const entryClass = mounted ? backClass : 'translate-y-4 scale-95 opacity-0'

          return (
            <div
              key={chapter.id}
              aria-hidden="true"
              className={`absolute inset-0 rounded-[24px] border border-stone-200 bg-white p-2.5 transition-all duration-700 ease-out pointer-events-none ${entryClass}`}
            >
              <div className="aspect-[4/4.4] w-full overflow-hidden rounded-[18px] bg-stone-100">
                <img
                  src={chapter.src}
                  alt=""
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          )
        })}

        {/* Predná aktívna karta */}
        {(() => {
          const current = STORY_CHAPTERS[activeIndex]
          return (
            <button
              type="button"
              onClick={nextChapter}
              aria-label={`Ďalšia kapitola príbehu (${current.pill})`}
              className={`relative z-20 block w-full text-left rounded-[24px] border border-stone-200 hover:border-neutral-900 bg-white p-2.5 cursor-pointer transition-all duration-700 ease-out focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 ${
                mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-[0.96]'
              }`}
            >
              <div className="aspect-[4/4.4] w-full overflow-hidden rounded-[18px] bg-stone-100">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-700"
                />
              </div>

              <div className="pt-3.5 pb-1.5 px-2 flex items-baseline justify-between gap-4">
                <p className="text-[14px] leading-[1.45] font-medium text-neutral-800">
                  {current.caption}
                </p>
                <span className="text-[11px] font-medium text-stone-400 tabular-nums whitespace-nowrap shrink-0">
                  0{activeIndex + 1} / 0{STORY_CHAPTERS.length} →
                </span>
              </div>
            </button>
          )
        })()}
      </div>

      {/* Pilulky na prepínanie kapitol príbehu */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
        {STORY_CHAPTERS.map((chapter, idx) => {
          const active = idx === activeIndex
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => selectChapter(idx)}
              aria-pressed={active}
              className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-neutral-900 text-white'
                  : 'bg-stone-100 text-neutral-600 hover:bg-stone-200 hover:text-neutral-900'
              }`}
            >
              {chapter.pill}
            </button>
          )
        })}
      </div>
    </div>
  )
}
