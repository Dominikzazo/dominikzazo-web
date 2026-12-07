import Link from 'next/link'
import { redirect } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { getMember } from '@/lib/members/session'
import AdminUnauthorized from '@/components/admin/AdminUnauthorized'

export const metadata = { title: 'Admin · Newsletter a kontakty' }

const NAV_LINKS = [
  { href: '/admin/newsletter/kontakty', label: 'Kontakty & Kvíz' },
  { href: '/admin/newsletter', label: 'Sekvencie' },
  { href: '/admin/newsletter/odberatelia', label: 'Odberatelia' },
  { href: '/admin/newsletter/tyzdenne', label: 'Týždenné' },
  { href: '/admin/newsletter/historia', label: 'História' },
]

export default async function AdminNewsletterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const m = await getMember()

  if (!m.isAuthed) {
    redirect('/sign-in?redirect_url=/admin/newsletter/kontakty')
  }

  if (!m.isAdmin) {
    return (
      <AdminUnauthorized
        email={m.email}
        redirectAfterSignOut="/admin/newsletter/kontakty"
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#fafaf8] text-neutral-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-[13px]">
            <Link
              href="/"
              className="text-stone-500 hover:text-neutral-900 transition-colors no-underline"
            >
              ← dominikzazo.sk
            </Link>
            <span className="text-stone-300">/</span>
            <Link
              href="/clenska/admin"
              className="text-stone-500 hover:text-neutral-900 transition-colors no-underline"
            >
              Kruh admin
            </Link>
            <span className="text-stone-300 hidden sm:inline">·</span>
            <nav className="flex flex-wrap items-center gap-1.5" aria-label="Admin navigácia">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-2.5 py-1 text-[12.5px] font-medium text-neutral-700 hover:bg-stone-100 hover:text-neutral-900 transition-colors no-underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2.5">
            {m.email && (
              <span className="hidden md:inline text-[12px] text-stone-500">{m.email}</span>
            )}
            <UserButton />
          </div>
        </div>
      </header>
      {children}
    </div>
  )
}
