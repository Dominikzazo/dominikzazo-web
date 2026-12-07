import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server'
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// Chránené route členskej sekcie a admin rozhrania. Verejný landing /clenska aj verejný web ostávajú otvorené.
const isProtected = createRouteMatcher([
  '/clenska/obsah(.*)',
  '/clenska/admin(.*)',
  '/clenska/media(.*)',
  '/admin(.*)',
])

const handleClerk = clerkMiddleware(async (auth, req) => {
  if (isProtected(req)) {
    await auth.protect()
  }
})

export default function proxy(req: NextRequest, event: NextFetchEvent) {
  if (!process.env.CLERK_SECRET_KEY) {
    if (isProtected(req)) {
      return NextResponse.json({ error: 'Authentication service is not configured.' }, { status: 503 })
    }
    return NextResponse.next()
  }
  return handleClerk(req, event)
}

export const config = {
  matcher: [
    // Vynechaj Next interné súbory a statické assety (okrem query params)
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Vždy spusti pre API routes
    '/(api|trpc)(.*)',
    // Clerk handshake / auto-proxy path
    '/__clerk/:path*',
  ],
}
