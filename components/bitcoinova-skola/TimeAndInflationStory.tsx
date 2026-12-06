'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { computePurchasingPowerSeries } from '@/lib/bitcoinova-skola/inflation-data'

const SAVINGS_OPTIONS = [5000, 10000, 25000]
const WAGE_OPTIONS = [8, 10, 15, 20]

function formatEur(val: number): string {
  return `${val.toLocaleString('sk-SK')} €`
}

/**
 * Interactive story + smooth Eurostat SVG chart showing how inflation erodes saved work hours.
 */
export default function TimeAndInflationStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [savings, setSavings] = useState(10000)
  const [hourlyWage, setHourlyWage] = useState(10)
  const [selectedIndex, setSelectedIndex] = useState(7) // 2025
  const [drawn, setDrawn] = useState(false)
  const [animProgress, setAnimProgress] = useState(0)

  const series = useMemo(
    () => computePurchasingPowerSeries(savings, hourlyWage),
    [savings, hourlyWage],
  )

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true)
      setAnimProgress(1)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          setDrawn(true)

          const start = performance.now()
          const duration = 1650
          const tick = (now: number) => {
            const raw = Math.min(1, (now - start) / duration)
            // Fast start, smooth slow finish
            const eased = 1 - Math.pow(1 - raw, 4)
            setAnimProgress(eased)
            if (raw < 1) {
              window.requestAnimationFrame(tick)
            }
          }
          window.requestAnimationFrame(tick)
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const finalPoint = series[series.length - 1]
  const activePoint = series[selectedIndex] ?? finalPoint

  const displayRealEur = drawn
    ? Math.round(
        savings - (savings - activePoint.realPurchasingPowerEur) * animProgress,
      )
    : savings
  const displayLostHours = drawn
    ? Math.round(activePoint.lostHoursOfWork * animProgress)
    : 0
  const displayCumPct = drawn
    ? (activePoint.cumulativeInflationPct * animProgress).toFixed(1).replace('.', ',')
    : '0,0'

  // SVG chart coordinates (viewBox 640 x 260)
  const padL = 56
  const padR = 24
  const padT = 26
  const padB = 38
  const plotW = 640 - padL - padR
  const plotH = 260 - padT - padB
  const minRatio = 0.55 // 55 % floor gives strong visual clarity without exaggerating

  const coords = series.map((pt, idx) => {
    const x = padL + (idx / (series.length - 1)) * plotW
    const ratio = pt.realPurchasingPowerEur / savings
    const clamped = Math.max(minRatio, Math.min(1, ratio))
    const y = padT + ((1 - clamped) / (1 - minRatio)) * plotH
    return { x, y, pt, idx }
  })

  const realLinePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ')

  const lossAreaPath = `${realLinePath} L ${coords[coords.length - 1].x.toFixed(1)} ${padT} L ${coords[0].x.toFixed(1)} ${padT} Z`

  return (
    <section id="inflacia" className="bg-stone-50/75 border-y border-stone-100 py-20 sm:py-24">
      <div ref={containerRef} className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-[66ch] mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand mb-3">
            Čas, práca a inflácia
          </p>
          <h2 className="font-heading font-bold text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.03em] text-neutral-900 mb-4">
            Prečo ti inflácia neberie len eurá, ale odpracovaný život.
          </h2>
          <p className="text-[16.5px] sm:text-[17.5px] leading-[1.65] text-neutral-600">
            Ideš do práce a vymeníš tam svoj čas za výplatu. Odložíš ju na účet ako rezervu. Číslo v banke síce ostáva rovnaké, no ceny rastú a tvoj uložený čas sa potichu riedi.
          </p>
        </div>

        {/* Interaktívne prepínače sumy a hodinovej mzdy */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-semibold text-stone-500 mr-1">
              Odložené úspory:
            </span>
            {SAVINGS_OPTIONS.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setSavings(amount)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  savings === amount
                    ? 'bg-neutral-900 text-white'
                    : 'bg-stone-100 text-neutral-700 hover:bg-stone-200'
                }`}
              >
                {formatEur(amount)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-semibold text-stone-500 mr-1">
              Tvoja čistá mzda:
            </span>
            {WAGE_OPTIONS.map((wage) => (
              <button
                key={wage}
                type="button"
                onClick={() => setHourlyWage(wage)}
                className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  hourlyWage === wage
                    ? 'bg-brand text-white'
                    : 'bg-stone-100 text-neutral-700 hover:bg-stone-200'
                }`}
              >
                {wage} €/h
              </button>
            ))}
          </div>
        </div>

        {/* 3-krokový reťazec: Práca -> Banka -> Zmiznutý čas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 mb-2">
              01 · Odpracovaný čas
            </div>
            <div className="font-heading font-bold text-[26px] text-neutral-900 tabular-nums">
              {activePoint.totalHoursWorked.toLocaleString('sk-SK')} hodín
            </div>
            <p className="text-[14px] text-neutral-600 mt-1.5 leading-relaxed">
              Toľko času v práci stojí odložených {formatEur(savings)} pri čistej mzde {hourlyWage} €/h.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 mb-2">
              02 · Na účte v roku {activePoint.year}
            </div>
            <div className="font-heading font-bold text-[26px] text-neutral-900 tabular-nums">
              {formatEur(savings)}
            </div>
            <p className="text-[14px] text-neutral-600 mt-1.5 leading-relaxed">
              Číslo na výpise ostalo rovnaké, no ceny na Slovensku od roku 2018 narástli o +{displayCumPct} %.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-200 bg-orange-50/55 p-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-2">
              03 · Reálna kúpna sila
            </div>
            <div className="font-heading font-bold text-[26px] text-neutral-900 tabular-nums">
              {formatEur(displayRealEur)}
            </div>
            <p className="text-[14px] text-neutral-700 mt-1.5 leading-relaxed">
              Z účtu potichu zmizlo <strong className="text-brand font-semibold">{displayLostHours} hodín</strong> tvojej práce (zhruba {activePoint.lostWorkDays} pracovných dní).
            </p>
          </div>
        </div>

        {/* Plynulo vykresľovaný SVG graf Eurostat 2018-2025 */}
        <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-heading font-bold text-[19px] sm:text-[21px] text-neutral-900">
                Vývoj kúpnej sily {formatEur(savings)} na Slovensku (2018 - 2025)
              </h3>
              <p className="text-[13.5px] text-stone-500 mt-0.5">
                Ťukni na ľubovoľný rok pre detail kúpnej sily a stratených hodín práce.
              </p>
            </div>

            <div className="flex items-center gap-4 text-[12.5px] font-medium text-neutral-600 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-stone-400 inline-block" />
                Číslo na účte
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-brand inline-block" />
                Reálna hodnota
              </span>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 640 260"
              className="w-full h-auto min-w-[320px]"
              role="img"
              aria-label="Graf poklesu kúpnej sily úspor na Slovensku medzi rokmi 2018 a 2025 podľa Eurostatu."
            >
              {/* Horizontálne pomocné linky */}
              {[1, 0.85, 0.7, 0.55].map((ratio) => {
                const y = padT + ((1 - ratio) / (1 - minRatio)) * plotH
                const eurLabel = Math.round(savings * ratio)
                return (
                  <g key={ratio}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={640 - padR}
                      y2={y}
                      stroke="#e7e5e4"
                      strokeWidth="1"
                      strokeDasharray={ratio === 1 ? '4 4' : undefined}
                    />
                    <text
                      x={padL - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="#78716c"
                      fontSize="11"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {eurLabel.toLocaleString('sk-SK')} €
                    </text>
                  </g>
                )
              })}

              {/* Plocha straty medzi nominálnou a reálnou hodnotou */}
              <path
                d={lossAreaPath}
                fill="#EA580C"
                style={{
                  opacity: drawn ? 0.1 : 0,
                  transition: 'opacity 1200ms cubic-bezier(0.16, 1, 0.3, 1) 200ms',
                }}
              />

              {/* Nominálna čiara (100 %) */}
              <line
                x1={padL}
                y1={padT}
                x2={640 - padR}
                y2={padT}
                stroke="#a8a29e"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />

              {/* Hlavná krivka reálnej kúpnej sily s fast-start slow-finish kreslením */}
              <path
                d={realLinePath}
                fill="none"
                stroke="#EA580C"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: drawn ? 0 : 1,
                  transition: 'stroke-dashoffset 1650ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />

              {/* Body a roky */}
              {coords.map(({ x, y, pt, idx }) => {
                const isSelected = idx === selectedIndex
                return (
                  <g
                    key={pt.year}
                    onClick={() => setSelectedIndex(idx)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className="cursor-pointer"
                  >
                    <circle cx={x} cy={y} r="14" fill="transparent" />
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 6 : 4}
                      fill={isSelected ? '#EA580C' : '#ffffff'}
                      stroke="#EA580C"
                      strokeWidth="2.5"
                      style={{
                        opacity: drawn ? 1 : 0,
                        transition: `opacity 450ms ease ${150 + idx * 120}ms`,
                      }}
                    />
                    <text
                      x={x}
                      y={246}
                      textAnchor="middle"
                      fill={isSelected ? '#171717' : '#78716c'}
                      fontWeight={isSelected ? '700' : '500'}
                      fontSize="11.5"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {pt.year}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          <div className="mt-4 pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-stone-500">
            <span>
              Zdroj dát: Eurostat, ročná harmonizovaná inflácia HICP pre Slovensko (2019 - 2025).
            </span>
            <span className="font-medium text-neutral-700">
              {activePoint.year}: ročná inflácia {activePoint.annualInflationPct.toString().replace('.', ',')} %
            </span>
          </div>
        </div>

        <p className="mt-6 text-[16px] leading-[1.65] text-neutral-700 max-w-[66ch]">
          Preto pre mňa Bitcoin nie je hra na rýchly zisk. Je to spôsob, ako chrániť svoj odpracovaný čas v peniazoch, ktoré nikto nevie jedným podpisom doliať vodou.
        </p>
      </div>
    </section>
  )
}
