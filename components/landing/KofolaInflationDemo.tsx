'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Interactive pitcher demo illustrating inflation as diluting an honest glass of Kofola with water.
 */
export default function KofolaInflationDemo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const interactedRef = useRef(false)
  const [diluted, setDiluted] = useState(false)
  const [pouring, setPouring] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDiluted(true)
      return
    }

    let timerId: number | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !interactedRef.current) {
          timerId = window.setTimeout(() => {
            if (!interactedRef.current) {
              setPouring(true)
              setDiluted(true)
              window.setTimeout(() => setPouring(false), 850)
            }
          }, 1100)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timerId) window.clearTimeout(timerId)
    }
  }, [])

  function handleSelect(nextDiluted: boolean) {
    interactedRef.current = true
    if (nextDiluted && !diluted) {
      setPouring(true)
      window.setTimeout(() => setPouring(false), 850)
    } else {
      setPouring(false)
    }
    setDiluted(nextDiluted)
  }

  return (
    <div
      ref={containerRef}
      className="my-10 sm:my-12 rounded-[22px] border border-zinc-800 bg-zinc-950/80 p-5 sm:p-9"
    >
      {/* Horný ovládací panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-zinc-800/80">
        <span className="text-[13.5px] font-medium text-zinc-400">
          Skús do džbánu doliať vodu:
        </span>

        <div className="inline-flex rounded-full border border-zinc-800 bg-zinc-900/90 p-1 self-start sm:self-auto max-w-full">
          <button
            type="button"
            onClick={() => handleSelect(false)}
            aria-pressed={!diluted}
            className={`rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              !diluted ? 'bg-white text-neutral-900' : 'text-zinc-400 hover:text-white'
            }`}
          >
            1 pohár (0,3 l)
          </button>
          <button
            type="button"
            onClick={() => handleSelect(true)}
            aria-pressed={diluted}
            className={`rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              diluted ? 'bg-white text-neutral-900' : 'text-zinc-400 hover:text-white'
            }`}
          >
            + Doliať vodu (1,3 l)
          </button>
        </div>
      </div>

      {/* Hlavná scéna: vektorový džbán vľavo + metriky a chat bublina vpravo */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center pt-7">
        {/* Vektorová scéna: fľaša Kofoly -> džbán + prúd vody */}
        <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d0f] px-3 py-4 sm:px-5 sm:py-5">
          <svg
            viewBox="0 0 460 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={
              diluted
                ? 'Džbán naplnený 1,3 litrom zriedenej Kofoly s vodou, farba je vyblednutá.'
                : 'Džbán s jedným poctivým pohárom čistej Kofoly (0,3 litra) a penou navrchu.'
            }
            className="w-full h-auto"
          >
            <defs>
              <clipPath id="pitcher-interior">
                <rect x="180" y="44" width="130" height="170" rx="14" />
              </clipPath>
            </defs>

            {/* Fľaša Kofoly vľavo */}
            <g>
              <rect x="59" y="54" width="20" height="8" rx="2" fill="#78350f" stroke="#a8a29e" strokeWidth="1.2" />
              <path
                d="M 60 62 L 60 82 L 42 108 L 42 204 C 42 211 47 216 54 216 L 84 216 C 91 216 96 211 96 204 L 96 108 L 78 82 L 78 62 Z"
                fill="#1c1917"
                stroke="#a8a29e"
                strokeWidth="1.6"
              />
              {/* Tmavý nápoj v spodnej časti fľaše */}
              <path
                d="M 45 148 L 93 148 L 93 203 C 93 209 89 213 83 213 L 55 213 C 49 213 45 209 45 203 Z"
                fill="#43200e"
              />
              {/* Etiketa */}
              <rect x="44" y="128" width="50" height="28" rx="3" fill="#78350f" />
              <text
                x="69"
                y="146"
                textAnchor="middle"
                fill="#f5ebe0"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="0.08em"
                fontFamily="var(--font-inter), sans-serif"
              >
                KOFOLA
              </text>
              <text
                x="69"
                y="236"
                textAnchor="middle"
                fill="#71717a"
                fontSize="11"
                fontFamily="var(--font-inter), sans-serif"
              >
                0,3 l základ
              </text>
            </g>

            {/* Šípka z fľaše do džbánu */}
            <path
              d="M 106 138 C 128 134, 146 138, 166 154"
              stroke="#52525b"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            <polygon points="168,156 159,155 164,148" fill="#52525b" />
            <text
              x="134"
              y="124"
              textAnchor="middle"
              fill="#a1a1aa"
              fontSize="10.5"
              fontFamily="var(--font-inter), sans-serif"
            >
              1 pohár
            </text>

            {/* Prúd vody zhora vpravo pri riedení */}
            <g
              style={{
                opacity: diluted ? 1 : 0.28,
                transition: 'opacity 500ms ease',
              }}
            >
              <path
                d="M 392 28 L 352 28 C 344 28, 338 33, 338 42"
                stroke="#71717a"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text
                x="398"
                y="22"
                textAnchor="end"
                fill={diluted ? '#93c5fd' : '#71717a'}
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-inter), sans-serif"
              >
                + 1,0 l vody
              </text>
              <path
                d="M 338 42 C 336 62, 294 64, 280 96"
                stroke="#93c5fd"
                strokeWidth={pouring ? '3.5' : '2.2'}
                strokeDasharray={diluted ? '5 4' : '2 6'}
                strokeLinecap="round"
                style={{
                  opacity: diluted ? (pouring ? 0.95 : 0.65) : 0,
                  transition: 'opacity 450ms ease, stroke-width 300ms ease',
                }}
              />
            </g>

            {/* Sklenený džbán v strede */}
            <g>
              {/* Tekutina vnútri džbánu */}
              <g clipPath="url(#pitcher-interior)">
                <rect
                  x="178"
                  y={diluted ? 62 : 158}
                  width="134"
                  height={diluted ? 156 : 60}
                  fill={diluted ? '#8c6d53' : '#43200e'}
                  fillOpacity={diluted ? 0.44 : 1}
                  style={{
                    transition: 'all 850ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                {/* Krémová pena na čistej Kofole */}
                <rect
                  x="178"
                  y={diluted ? 58 : 152}
                  width="134"
                  height="8"
                  fill="#f5ebe0"
                  style={{
                    opacity: diluted ? 0 : 0.95,
                    transition: 'all 700ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                {/* Jemné bublinky v čistej Kofole */}
                <g
                  style={{
                    opacity: diluted ? 0.15 : 0.5,
                    transition: 'opacity 600ms ease',
                  }}
                >
                  <circle cx="212" cy="182" r="2.2" fill="#fde68a" />
                  <circle cx="238" cy="196" r="1.8" fill="#fde68a" />
                  <circle cx="264" cy="176" r="2" fill="#fde68a" />
                  <circle cx="284" cy="192" r="1.6" fill="#fde68a" />
                </g>
              </g>

              {/* Odmerná stupnica vnútri steny džbánu (bez zásahu do uška ani peny) */}
              <line x1="298" y1="62" x2="311" y2="62" stroke={diluted ? '#93c5fd' : '#52525b'} strokeWidth="1.4" />
              <text
                x="298"
                y="75"
                textAnchor="end"
                fill={diluted ? '#e4e4e7' : '#71717a'}
                fontSize="10"
                fontWeight="500"
                fontFamily="var(--font-inter), sans-serif"
              >
                1,3 l · zriedené
              </text>

              <line x1="298" y1="158" x2="311" y2="158" stroke="#a1a1aa" strokeWidth="1.4" />
              <text
                x="298"
                y="173"
                textAnchor="end"
                fill="#d4d4d8"
                fontSize="10"
                fontWeight="500"
                fontFamily="var(--font-inter), sans-serif"
              >
                0,3 l · poctivé
              </text>

              {/* Obrys džbánu a uško */}
              <path
                d="M 166 42 L 178 52 L 178 200 C 178 210 185 216 195 216 L 295 216 C 305 216 312 210 312 200 L 312 42 Z"
                stroke="#d4d4d8"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M 312 72 L 336 72 C 345 72 350 78 350 88 L 350 144 C 350 154 345 160 336 160 L 312 160"
                stroke="#d4d4d8"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* Pravá strana: porovnanie objem vs. chuť + Dominikova chat bublina */}
        <div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Objem v džbáne
              </div>
              <div className="font-heading font-bold text-[22px] text-white mt-1 tabular-nums">
                {diluted ? '1,3 litra' : '0,3 litra'}
              </div>
              <div className="text-[12px] text-zinc-400 mt-0.5">
                {diluted ? '4x viac tekutiny' : '1 poctivý pohár'}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Skutočná chuť
              </div>
              <div
                className={`font-heading font-bold text-[22px] mt-1 tabular-nums ${
                  diluted ? 'text-amber-300' : 'text-white'
                }`}
              >
                {diluted ? '23 %' : '100 %'}
              </div>
              <div className="text-[12px] text-zinc-400 mt-0.5">
                {diluted ? 'zafarbená voda' : 'plná čapovaná chuť'}
              </div>
            </div>
          </div>

          {/* Dominikova chat bublina s jeho fotkou */}
          <div className="flex items-end gap-3.5">
            <img
              src="/images/dominik-portrait.jpg"
              alt="Dominik Žažo"
              className="w-11 h-11 rounded-full object-cover border border-zinc-700 shrink-0"
            />
            <div className="rounded-2xl rounded-bl-sm border border-zinc-700/90 bg-zinc-900 px-5 py-4 transition-all duration-500">
              <div className="text-[11px] font-medium text-zinc-400 mb-1">Dominik</div>
              {diluted ? (
                <>
                  <p className="text-[17px] font-semibold text-white leading-snug">
                    Ako asi bude chutiť? :)
                  </p>
                  <p className="text-[14.5px] text-zinc-300 leading-relaxed mt-1.5">
                    Džbán je síce plný až po vrch, ale piješ len zafarbenú vodu.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[17px] font-semibold text-white leading-snug">
                    Menej v džbáne, ale plná chuť.
                  </p>
                  <p className="text-[14.5px] text-zinc-300 leading-relaxed mt-1.5">
                    Klikni hore na Doliať vodu a pozri sa, čo spraví riedenie.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
