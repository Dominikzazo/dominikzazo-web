import Link from 'next/link'
import { redirect } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { getMember } from '@/lib/members/session'
import AdminUnauthorized from '@/components/admin/AdminUnauthorized'
import AdminNav from '@/components/admin/AdminNav'

export const metadata = { title: 'Admin · Dominik Žažo' }

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const m = await getMember()

  if (!m.isAuthed) {
    redirect('/sign-in?redirect_url=/admin')
  }

  if (!m.isAdmin) {
    return (
      <AdminUnauthorized
        email={m.email}
        redirectAfterSignOut="/admin"
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#fafaf8] text-neutral-900">
      <header className="border-b border-stone-200 bg-white sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-[13px]">
            <Link
              href="/"
              className="text-stone-500 hover:text-neutral-900 transition-colors no-underline"
            >
              ← dominikzazo.sk
            </Link>
            <span className="text-stone-300 hidden sm:inline">/</span>
            <AdminNav />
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
