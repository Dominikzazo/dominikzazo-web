import { describe, expect, it } from 'vitest'
import { computePurchasingPowerSeries } from '../inflation-data'

describe('inflation-data (Eurostat HICP SR 2019-2025)', () => {
  it('computes 10 000 EUR -> 6 933 EUR and +44.2 % cumulative inflation by 2025', () => {
    const series = computePurchasingPowerSeries(10000, 10)
    const start = series[0]
    const end = series[series.length - 1]

    expect(start.year).toBe(2018)
    expect(start.realPurchasingPowerEur).toBe(10000)
    expect(start.cumulativeInflationPct).toBe(0)

    expect(end.year).toBe(2025)
    expect(end.cumulativeInflationPct).toBe(44.2)
    expect(end.realPurchasingPowerEur).toBe(6933)
    expect(end.lostPurchasingPowerEur).toBe(3067)
    expect(end.totalHoursWorked).toBe(1000)
    expect(end.lostHoursOfWork).toBe(307)
    expect(end.lostWorkDays).toBe(38)
  })

  it('scales lost hours linearly with hourly net wage', () => {
    const at20 = computePurchasingPowerSeries(10000, 20)
    const end20 = at20[at20.length - 1]
    expect(end20.totalHoursWorked).toBe(500)
    expect(end20.lostHoursOfWork).toBe(153)
  })
})
