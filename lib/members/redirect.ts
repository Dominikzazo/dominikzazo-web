/**
 * Bezpečne vyhodnotí parameter redirect_url pre prihlásenie (Clerk),
 * aby sa po prihlásení vrátilo presne tam, odkiaľ admin prišiel,
 * a nikdy neodkázalo na cudziu doménu.
 */
export function resolveSafeRedirect(raw?: string): { target: string; explicit: boolean } {
  if (!raw) return { target: '/clenska/obsah', explicit: false }
  if (raw.startsWith('/') && !raw.startsWith('//')) {
    return { target: raw, explicit: true }
  }
  try {
    const u = new URL(raw)
    if (
      u.hostname === 'dominikzazo.sk' ||
      u.hostname === 'www.dominikzazo.sk' ||
      u.hostname === 'localhost'
    ) {
      const path = `${u.pathname}${u.search}${u.hash}`
      if (path.startsWith('/') && !path.startsWith('//')) {
        return { target: path, explicit: true }
      }
    }
  } catch {
    // neplatná URL adresa: spadneme na bezpečný default
  }
  return { target: '/clenska/obsah', explicit: false }
}
