import type { Metadata } from 'next'
import BitcoinQuiz from '@/components/bitcoinova-skola/BitcoinQuiz'

export const metadata: Metadata = {
  title: 'Kvíz: Tvoja cesta k Bitcoinu · Dominik Žažo',
  description:
    '7 rýchlych otázok za 90 sekúnd. Získaj férový prehľad možností, plusov, rizík a prvých krokov pre tvoju situáciu.',
}

export default function BitcoinQuizPage() {
  return <BitcoinQuiz />
}
