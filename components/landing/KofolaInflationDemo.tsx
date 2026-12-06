'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type LiquidPhase = 'empty' | 'pure' | 'diluted'
type ChatPhase = 'hidden' | 'typing' | 'message'

/**
 * Interactive 2-act Kofola dilution demo with scroll-gated choreography and pop-up chat bubble.
 */
export default function KofolaInflationDemo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const interactedRef = useRef(false)
  const timersRef = useRef<number[]>([])

  const [liquidPhase, setLiquidPhase] = useState<LiquidPhase>('empty')
  const [pouringBottle, setPouringBottle] = useState(false)
  const [pouringWater, setPouringWater] = useState(false)
  const [chatPhase, setChatPhase] = useState<ChatPhase>('hidden')
  const [bubbleAct, setBubbleAct] = useState<1 | 2>(1)

  const isDiluted = liquidPhase === 'diluted'
  const isPure = liquidPhase === 'pure'

  function clearAllTimers() {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }

  function queueTimer(fn: () => void, ms: number) {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }

  function runChoreography(respectInteracted: boolean) {
    clearAllTimers()
    setLiquidPhase('empty')
    setPouringBottle(false)
    setPouringWater(false)
    setChatPhase('hidden')
    setBubbleAct(1)

    // Act 1: Pour 0.3 l of honest Kofola
    queueTimer(() => {
      if (respectInteracted && interactedRef.current) return
      setPouringBottle(true)
      setLiquidPhase('pure')
    }, 450)

    queueTimer(() => {
      if (respectInteracted && interactedRef.current) return
      setPouringBottle(false)
      setChatPhase('typing')
    }, 1250)

    // Act 1 message appears and stays readable for 2.6 seconds
    queueTimer(() => {
      if (respectInteracted && interactedRef.current) return
      setBubbleAct(1)
      setChatPhase('message')
    }, 2150)

    // Act 2: Dilute with + 1.0 l of water
    queueTimer(() => {
      if (respectInteracted && interactedRef.current) return
      setPouringWater(true)
      setLiquidPhase('diluted')
    }, 4750)

    queueTimer(() => {
      if (respectInteracted && interactedRef.current) return
      setChatPhase('typing')
    }, 5150)

    queueTimer(() => {
      if (respectInteracted && interactedRef.current) return
      setPouringWater(false)
      setBubbleAct(2)
      setChatPhase('message')
    }, 5950)
  }

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLiquidPhase('diluted')
      setBubbleAct(2)
      setChatPhase('message')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !interactedRef.current) {
          observer.disconnect()
          runChoreography(true)
        }
      },
      { threshold: 0.55, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      clearAllTimers()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleSelect(target: 'pure' | 'diluted') {
    interactedRef.current = true
    clearAllTimers()
    setChatPhase('typing')

    if (target === 'pure') {
      setPouringWater(false)
      setPouringBottle(true)
      setLiquidPhase('pure')
      setBubbleAct(1)
      queueTimer(() => setPouringBottle(false), 700)
    } else {
      setPouringBottle(false)
      setPouringWater(true)
      setLiquidPhase('diluted')
      setBubbleAct(2)
      queueTimer(() => setPouringWater(false), 750)
    }

    queueTimer(() => {
      setChatPhase('message')
    }, 550)
  }

  function handleReplay() {
    interactedRef.current = false
    runChoreography(false)
  }

  const liquidY = liquidPhase === 'empty' ? 216 : isDiluted ? 62 : 158
  const liquidHeight = liquidPhase === 'empty' ? 0 : isDiluted ? 156 : 60

  return (
    <div
      ref={containerRef}
      className="my-10 sm:my-12 rounded-[22px] border border-zinc-800 bg-zinc-950/80 p-5 sm:p-9"
    >
      <style>{`
        @keyframes kofolaFizz {
          0%, 100% { transform: translateY(0); opacity: 0.25; }
          50% { transform: translateY(-12px); opacity: 0.75; }
        }
        @keyframes kofolaStreamFlow {
          from { stroke-dashoffset: 18; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes typingDotBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.35; }
          40% { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes bubblePopIn {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes bubbleMessageIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .kofola-fizz-1 { animation: kofolaFizz 2.6s ease-in-out infinite; }
        .kofola-fizz-2 { animation: kofolaFizz 3.1s ease-in-out 0.6s infinite; }
        .kofola-fizz-3 { animation: kofolaFizz 2.3s ease-in-out 1.1s infinite; }
        .kofola-stream { animation: kofolaStreamFlow 0.45s linear infinite; }
        .typing-dot-1 { animation: typingDotBounce 1.1s ease-in-out infinite; }
        .typing-dot-2 { animation: typingDotBounce 1.1s ease-in-out 0.16s infinite; }
        .typing-dot-3 { animation: typingDotBounce 1.1s ease-in-out 0.32s infinite; }
        .bubble-pop-in { animation: bubblePopIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .bubble-msg-in { animation: bubbleMessageIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .kofola-fizz-1, .kofola-fizz-2, .kofola-fizz-3,
          .kofola-stream, .typing-dot-1, .typing-dot-2, .typing-dot-3,
          .bubble-pop-in, .bubble-msg-in {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* Horný ovládací panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-zinc-800/80">
        <span className="text-[13.5px] font-medium text-zinc-400">
          Skús do džbánu doliať vodu:
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-zinc-800 bg-zinc-900/90 p-1 max-w-full">
            <button
              type="button"
              onClick={() => handleSelect('pure')}
              aria-pressed={isPure}
              className={`rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isPure ? 'bg-white text-neutral-900' : 'text-zinc-400 hover:text-white'
              }`}
            >
              1 pohár (0,3 l)
            </button>
            <button
              type="button"
              onClick={() => handleSelect('diluted')}
              aria-pressed={isDiluted}
              className={`rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isDiluted ? 'bg-white text-neutral-900' : 'text-zinc-400 hover:text-white'
              }`}
            >
              + Doliať vodu (1,3 l)
            </button>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="rounded-full border border-zinc-800 hover:border-zinc-600 px-3 py-1.5 text-[11.5px] font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Prehrať ↻
          </button>
        </div>
      </div>

      {/* Hlavná scéna: na mobile [Džbán -> Chat bublina -> Metriky], na desktope [Džbán vľavo | Bublina + Metriky vpravo] */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-5 lg:gap-x-10 lg:gap-y-6 items-center pt-7">
        {/* Vektorová scéna: fľaša Kofoly -> džbán + prúd vody */}
        <div className="lg:col-start-1 lg:row-span-2 rounded-2xl border border-zinc-800/80 bg-[#0d0d0f] px-3 py-4 sm:px-5 sm:py-5">
          <svg
            viewBox="0 0 460 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={
              isDiluted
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
            <g
              style={{
                transform: pouringBottle ? 'rotate(11deg) translate(4px, -6px)' : 'rotate(0deg)',
                transformOrigin: '78px 186px',
                transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect x="59" y="54" width="20" height="8" rx="2" fill="#78350f" stroke="#a8a29e" strokeWidth="1.2" />
              <path
                d="M 60 62 L 60 82 L 42 108 L 42 204 C 42 211 47 216 54 216 L 84 216 C 91 216 96 211 96 204 L 96 108 L 78 82 L 78 62 Z"
                fill="#1c1917"
                stroke="#a8a29e"
                strokeWidth="1.6"
              />
              <path
                d="M 45 148 L 93 148 L 93 203 C 93 209 89 213 83 213 L 55 213 C 49 213 45 209 45 203 Z"
                fill="#43200e"
              />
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

            {/* Prúd Kofoly z fľaše do džbánu */}
            <path
              d="M 98 118 C 128 116, 152 130, 184 166"
              stroke={pouringBottle ? '#92400e' : '#52525b'}
              strokeWidth={pouringBottle ? '3.4' : '1.4'}
              strokeDasharray={pouringBottle ? '6 4' : '4 4'}
              strokeLinecap="round"
              className={pouringBottle ? 'kofola-stream' : undefined}
              style={{
                opacity: pouringBottle ? 0.95 : 0.45,
                transition: 'opacity 350ms ease, stroke-width 350ms ease',
              }}
            />
            <polygon points="168,156 159,155 164,148" fill="#52525b" opacity={pouringBottle ? 0 : 0.8} />
            <text
              x="134"
              y="112"
              textAnchor="middle"
              fill={pouringBottle ? '#fbbf24' : '#a1a1aa'}
              fontSize="10.5"
              fontWeight={pouringBottle ? '600' : '400'}
              fontFamily="var(--font-inter), sans-serif"
            >
              1 pohár
            </text>

            {/* Prúd vody zhora vpravo pri riedení */}
            <g
              style={{
                opacity: isDiluted || pouringWater ? 1 : 0.28,
                transition: 'opacity 450ms ease',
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
                fill={isDiluted || pouringWater ? '#93c5fd' : '#71717a'}
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-inter), sans-serif"
              >
                + 1,0 l vody
              </text>
              <path
                d="M 338 42 C 336 62, 294 64, 280 96"
                stroke="#93c5fd"
                strokeWidth={pouringWater ? '3.6' : '2.1'}
                strokeDasharray="5 4"
                strokeLinecap="round"
                className={pouringWater ? 'kofola-stream' : undefined}
                style={{
                  opacity: pouringWater ? 0.98 : isDiluted ? 0.5 : 0,
                  transition: 'opacity 400ms ease, stroke-width 300ms ease',
                }}
              />
            </g>

            {/* Sklenený džbán v strede */}
            <g>
              <g clipPath="url(#pitcher-interior)">
                <rect
                  x="178"
                  y={liquidY}
                  width="134"
                  height={liquidHeight}
                  fill={isDiluted ? '#8c6d53' : '#43200e'}
                  fillOpacity={isDiluted ? 0.44 : 1}
                  style={{
                    transition: 'all 750ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                <rect
                  x="178"
                  y={liquidPhase === 'empty' ? 214 : isDiluted ? 58 : 152}
                  width="134"
                  height="8"
                  fill="#f5ebe0"
                  style={{
                    opacity: isPure ? 0.95 : 0,
                    transition: 'all 650ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                <g
                  style={{
                    opacity: liquidPhase === 'empty' ? 0 : isDiluted ? 0.18 : 0.75,
                    transition: 'opacity 500ms ease',
                  }}
                >
                  <circle cx="212" cy="188" r="2.2" fill="#fde68a" className="kofola-fizz-1" />
                  <circle cx="238" cy="198" r="1.8" fill="#fde68a" className="kofola-fizz-2" />
                  <circle cx="264" cy="184" r="2.1" fill="#fde68a" className="kofola-fizz-3" />
                  <circle cx="284" cy="196" r="1.6" fill="#fde68a" className="kofola-fizz-1" />
                </g>
              </g>

              <line x1="298" y1="62" x2="311" y2="62" stroke={isDiluted ? '#93c5fd' : '#52525b'} strokeWidth="1.4" />
              <text
                x="298"
                y="75"
                textAnchor="end"
                fill={isDiluted ? '#e4e4e7' : '#71717a'}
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

        {/* Chat bublina: na mobile priamo pod džbánom v zornom poli, na desktope hneď vpravo hore */}
        <div className="lg:col-start-2 lg:row-start-1 min-h-[126px] flex items-center">
          {chatPhase === 'hidden' ? (
            <div className="flex items-center gap-3.5 text-zinc-500 text-[13.5px]">
              <img
                src="/images/dominik-portrait.jpg"
                alt="Dominik Žažo"
                className="w-11 h-11 rounded-full object-cover border border-zinc-800 shrink-0 opacity-75"
              />
              <span>Nalievam prvý pohár...</span>
            </div>
          ) : (
            <div className="w-full flex items-end gap-3.5 bubble-pop-in">
              <img
                src="/images/dominik-portrait.jpg"
                alt="Dominik Žažo"
                className="w-11 h-11 rounded-full object-cover border-2 border-brand shrink-0"
              />
              <div className="flex-1 min-h-[116px] rounded-2xl rounded-bl-sm border border-zinc-700 bg-zinc-900 px-5 py-4 flex flex-col justify-center">
                {chatPhase === 'typing' ? (
                  <div className="flex flex-col gap-2.5" aria-live="polite">
                    <div className="text-[11px] font-medium text-brand">Dominik píše...</div>
                    <div className="flex items-center gap-1.5 h-5">
                      <span className="w-2 h-2 rounded-full bg-zinc-300 typing-dot-1" />
                      <span className="w-2 h-2 rounded-full bg-zinc-300 typing-dot-2" />
                      <span className="w-2 h-2 rounded-full bg-zinc-300 typing-dot-3" />
                    </div>
                  </div>
                ) : (
                  <div key={bubbleAct} className="bubble-msg-in" aria-live="polite">
                    <div className="text-[11px] font-medium text-brand mb-1">Dominik</div>
                    {bubbleAct === 2 ? (
                      <>
                        <p className="text-[16.5px] font-semibold text-white leading-snug">
                          Zrazu máš plný džbán, ale piješ len zafarbenú vodu.
                        </p>
                        <p className="text-[14px] text-zinc-300 leading-relaxed mt-1.5">
                          Presne takto riedi inflácia úspory na účte aj náš odpracovaný čas.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-[16.5px] font-semibold text-white leading-snug">
                          Jeden poctivý pohár. Menej v džbáne, ale 100 % chuť.
                        </p>
                        <p className="text-[14px] text-zinc-300 leading-relaxed mt-1.5">
                          Sleduj teraz, čo sa stane, keď do neho štát doleje liter vody.
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Metriky: Objem vs. Skutočná chuť */}
        <div className="lg:col-start-2 lg:row-start-2 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Objem v džbáne
            </div>
            <div className="font-heading font-bold text-[22px] text-white mt-1 tabular-nums">
              {liquidPhase === 'empty' ? '0,0 litra' : isDiluted ? '1,3 litra' : '0,3 litra'}
            </div>
            <div className="text-[12px] text-zinc-400 mt-0.5">
              {liquidPhase === 'empty'
                ? 'prázdny džbán'
                : isDiluted
                  ? '4x viac tekutiny'
                  : '1 poctivý pohár'}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Skutočná chuť
            </div>
            <div
              className={`font-heading font-bold text-[22px] mt-1 tabular-nums ${
                isDiluted ? 'text-brand' : 'text-white'
              }`}
            >
              {liquidPhase === 'empty' ? '0 %' : isDiluted ? '23 %' : '100 %'}
            </div>
            <div className="text-[12px] text-zinc-400 mt-0.5">
              {liquidPhase === 'empty'
                ? 'čaká na naliatie'
                : isDiluted
                  ? 'zafarbená voda'
                  : 'plná čapovaná chuť'}
            </div>
          </div>
        </div>
      </div>

      {/* Logický mostík na reálne čísla Slovenska */}
      <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-[14px] text-zinc-400">
          V realite takto <strong className="text-white font-semibold">10 000 €</strong> na účte od roku 2019 stratilo kúpnu silu na <strong className="text-brand font-semibold">6 933 €</strong> (Eurostat).
        </p>
        <Link
          href="/bitcoinova-skola#inflacia"
          className="text-[13.5px] font-semibold text-white hover:text-brand transition-colors whitespace-nowrap"
        >
          Pozrieť, koľko hodín práce zmizlo →
        </Link>
      </div>
    </div>
  )
}
