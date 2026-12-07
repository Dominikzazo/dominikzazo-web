import { SignIn } from '@clerk/nextjs'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getMember } from '@/lib/members/session'
import { resolveSafeRedirect } from '@/lib/members/redirect'

export const metadata = { title: 'Prihlásenie · Dominik Žažo' }

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect_url?: string }>
}) {
  const params = await searchParams
  const { target, explicit } = resolveSafeRedirect(params?.redirect_url)

  const member = await getMember()
  if (member.isAuthed) redirect(target)

  const isAdminRedirect = target.startsWith('/admin')

  return (
    <main className="min-h-screen bg-[#fafaf8] flex flex-col items-center justify-center px-4 py-16">
      <Link
        href={isAdminRedirect ? '/' : '/clenska'}
        className="mb-8 text-[13px] text-[#888] hover:text-[#1a1a1a] transition-colors no-underline"
      >
        {isAdminRedirect ? '← dominikzazo.sk' : '← kruh'}
      </Link>
      <SignIn
        signUpUrl="/sign-up"
        forceRedirectUrl={explicit ? target : undefined}
        fallbackRedirectUrl={target}
      />
    </main>
  )
}
