import Link from 'next/link'
import { SignOutButton } from '@clerk/nextjs'

/**
 * Zdieľaná obrazovka pre prihlásených používateľov bez admin práv,
 * aby namiesto tichého presmerovania na "/" videli svoj aktívny e-mail a mohli prepnúť účet.
 */
export default function AdminUnauthorized({
  email,
  redirectAfterSignOut,
}: {
  email: string | null
  redirectAfterSignOut: string
}) {
  const signInUrl = `/sign-in?redirect_url=${encodeURIComponent(redirectAfterSignOut)}`

  return (
    <main className="min-h-screen bg-[#fafaf8] text-neutral-900 flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-7 sm:p-8 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-3">
          Admin prístup
        </p>
        <h1 className="font-heading font-bold text-[22px] tracking-[-0.02em] text-neutral-900 mb-2">
          Tento účet nemá admin prístup
        </h1>
        <p className="text-[14.5px] leading-relaxed text-neutral-600 mb-6">
          Si prihlásený ako{' '}
          <strong className="font-semibold text-neutral-900">
            {email ?? 'neznámy účet'}
          </strong>
          , ale tento e-mail nie je nastavený ako admin. Odhlás sa a prihlás sa svojím hlavným admin e-mailom.
        </p>

        <div className="flex flex-col gap-3">
          <SignOutButton redirectUrl={signInUrl}>
            <button
              type="button"
              className="w-full rounded-full bg-neutral-900 hover:bg-neutral-800 text-white px-5 py-3 text-[14px] font-semibold transition-colors cursor-pointer"
            >
              Odhlásiť sa a prepnúť účet
            </button>
          </SignOutButton>
          <Link
            href="/"
            className="text-center text-[13.5px] text-stone-500 hover:text-neutral-900 transition-colors py-1.5 no-underline"
          >
            ← Späť na dominikzazo.sk
          </Link>
        </div>
      </div>
    </main>
  )
}
