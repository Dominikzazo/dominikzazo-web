'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/admin', label: 'Prehľad', exact: true },
  { href: '/admin/kontakty', label: 'Kontakty', exact: false },
  { href: '/admin/poslat', label: 'Napísať mail', exact: false },
  { href: '/admin/sekvencie', label: 'Uvítacie maily', exact: false },
]

export default function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-wrap items-center gap-1" aria-label="Admin navigácia">
      {NAV_ITEMS.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors no-underline ${
              active
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-600 hover:bg-stone-100 hover:text-neutral-900'
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
