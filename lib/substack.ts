export interface SubstackPost {
  title: string
  link: string
  publishedAt: string
  dateLabel: string
  excerpt: string
}

const FEED_URL = 'https://dominikzazo.substack.com/feed'

export const FALLBACK_SUBSTACK_POSTS: SubstackPost[] = [
  {
    title: 'Ahojte. Opäť.',
    link: 'https://dominikzazo.substack.com/p/ahojte-opat',
    publishedAt: '2026-11-16T13:51:44.000Z',
    dateLabel: '16. novembra 2026',
    excerpt: 'O poslednom polroku a o tom, že mi chýbaš.',
  },
  {
    title: '“To zízate, čo?” - veta, ktorá skrýva oveľa viac',
    link: 'https://dominikzazo.substack.com/p/to-zizate-co-veta-ktora-skryva-ovela',
    publishedAt: '2026-05-18T08:44:11.000Z',
    dateLabel: '18. mája 2026',
    excerpt: '(Verím, že tento substack nečíta môj učiteľ, lebo to ešte len budem zízať ja :D)',
  },
  {
    title: 'Najkratší Substack!',
    link: 'https://dominikzazo.substack.com/p/najkratsi-substack',
    publishedAt: '2026-03-22T17:41:23.000Z',
    dateLabel: '22. marca 2026',
    excerpt: 'V sobotu som bol na pohrebe. Táto myšlienka vo mne výrazne zarezonovala.',
  },
]

function getTag(chunk: string, tag: string): string {
  const escTag = tag.replace(/:/g, '\\:')
  const cdata = chunk.match(
    new RegExp(`<${escTag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${escTag}>`, 'i'),
  )
  if (cdata) return cdata[1].trim()
  const plain = chunk.match(new RegExp(`<${escTag}[^>]*>([\\s\\S]*?)<\\/${escTag}>`, 'i'))
  return plain ? plain[1].trim() : ''
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(parseInt(n, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\u2014/g, ' - ')
}

function stripBoilerplateHtml(html: string): string {
  return html
    .replace(/<div[^>]*class="[^"]*subscription-widget[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>/gi, ' ')
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<p[^>]*class="[^"]*button-wrapper[^"]*"[^>]*>[\s\S]*?<\/p>/gi, ' ')
}

function cleanText(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function trimExcerpt(text: string, maxLength = 160): string {
  if (text.length <= maxLength) return text
  const sliced = text.slice(0, maxLength)
  const lastSpace = sliced.lastIndexOf(' ')
  const cut = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced
  return `${cut.replace(/[.,;:!?-]+$/, '')}...`
}

function formatSlovakDate(pubDate: string): { publishedAt: string; dateLabel: string } {
  const parsed = pubDate ? new Date(pubDate) : null
  if (!parsed || Number.isNaN(parsed.getTime())) {
    return { publishedAt: '', dateLabel: '' }
  }
  const dateLabel = new Intl.DateTimeFormat('sk-SK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed)
  return { publishedAt: parsed.toISOString(), dateLabel }
}

/**
 * Extracts normalized Substack posts from an RSS XML payload.
 */
export function parseSubstackFeed(xml: string, limit = 3): SubstackPost[] {
  const items: SubstackPost[] = []
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi
  let match: RegExpExecArray | null

  while ((match = itemRegex.exec(xml)) !== null && items.length < limit) {
    const chunk = match[1]
    const title = cleanText(getTag(chunk, 'title'))
    if (!title) continue

    const link = getTag(chunk, 'link') || getTag(chunk, 'guid') || 'https://dominikzazo.substack.com'
    const pubDate = getTag(chunk, 'pubDate')
    const { publishedAt, dateLabel } = formatSlovakDate(pubDate)

    const descText = cleanText(getTag(chunk, 'description'))
    const contentRaw = stripBoilerplateHtml(getTag(chunk, 'content:encoded'))
    const contentText = cleanText(contentRaw)

    const baseExcerpt = descText.length >= 25 ? descText : contentText || descText
    const excerpt = trimExcerpt(baseExcerpt, 160)

    items.push({
      title,
      link,
      publishedAt,
      dateLabel,
      excerpt,
    })
  }

  return items
}

/**
 * Fetches latest Substack posts via RSS with 1-hour ISR revalidation and safe fallback.
 */
export async function getLatestSubstackPosts(limit = 3): Promise<SubstackPost[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; dominikzazo.sk/1.0)' },
    })
    if (!res.ok) return FALLBACK_SUBSTACK_POSTS.slice(0, limit)
    const xml = await res.text()
    const parsed = parseSubstackFeed(xml, limit)
    return parsed.length > 0 ? parsed : FALLBACK_SUBSTACK_POSTS.slice(0, limit)
  } catch {
    return FALLBACK_SUBSTACK_POSTS.slice(0, limit)
  }
}
