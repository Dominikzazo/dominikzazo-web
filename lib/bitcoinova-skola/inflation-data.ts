export interface InflationYearRate {
  year: number
  rate: number
}

/**
 * Official Eurostat annual average HICP inflation rates for Slovakia (prc_hicp_aind, 2019-2025).
 * Year 2018 serves as the 100.0 baseline index before the 2019-2025 cumulative erosion.
 */
export const SLOVAKIA_HICP_RATES: InflationYearRate[] = [
  { year: 2018, rate: 0 },
  { year: 2019, rate: 2.8 },
  { year: 2020, rate: 2.0 },
  { year: 2021, rate: 2.8 },
  { year: 2022, rate: 12.1 },
  { year: 2023, rate: 11.0 },
  { year: 2024, rate: 3.2 },
  { year: 2025, rate: 4.2 },
]

export interface PurchasingPowerPoint {
  year: number
  annualInflationPct: number
  cumulativeInflationPct: number
  nominalSavingsEur: number
  realPurchasingPowerEur: number
  lostPurchasingPowerEur: number
  totalHoursWorked: number
  lostHoursOfWork: number
  lostWorkDays: number
}

export function computePurchasingPowerSeries(
  initialSavingsEur = 10000,
  hourlyNetWageEur = 10,
): PurchasingPowerPoint[] {
  const safeSavings = Math.max(100, initialSavingsEur)
  const safeWage = Math.max(1, hourlyNetWageEur)
  const totalHoursWorked = Math.round(safeSavings / safeWage)

  let priceIndex = 1

  return SLOVAKIA_HICP_RATES.map((entry) => {
    if (entry.rate > 0) {
      priceIndex *= 1 + entry.rate / 100
    }

    const cumulativeInflationPct = Number(((priceIndex - 1) * 100).toFixed(1))
    const realPurchasingPowerEur = Math.round(safeSavings / priceIndex)
    const lostPurchasingPowerEur = Math.max(0, safeSavings - realPurchasingPowerEur)
    const lostHoursOfWork = Math.round(lostPurchasingPowerEur / safeWage)
    const lostWorkDays = Math.round(lostHoursOfWork / 8)

    return {
      year: entry.year,
      annualInflationPct: entry.rate,
      cumulativeInflationPct,
      nominalSavingsEur: safeSavings,
      realPurchasingPowerEur,
      lostPurchasingPowerEur,
      totalHoursWorked,
      lostHoursOfWork,
      lostWorkDays,
    }
  })
}
