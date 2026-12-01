import { describe, it, expect } from 'vitest'
import { parseSubstackFeed } from '../substack'

const SAMPLE_XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <item>
      <title><![CDATA[O tichu a &#382;urn&#225;li]]></title>
      <link>https://dominikzazo.substack.com/p/o-tichu</link>
      <pubDate>Mon, 16 Nov 2026 13:51:44 GMT</pubDate>
      <description><![CDATA[Kr&#225;tky opis s d&#314;&#382;kou nad dvadsa&#357;p&#228;&#357; znakov.]]></description>
    </item>
    <item>
      <title><![CDATA[Z&#225;pisky #1]]></title>
      <link>https://dominikzazo.substack.com/p/zapisky-1</link>
      <pubDate>Sun, 22 Feb 2026 16:03:10 GMT</pubDate>
      <description><![CDATA[22.2.2026]]></description>
      <content:encoded><![CDATA[
        <figure><img src="https://example.com/a.jpg" /></figure>
        <p>Toto je skuto&#269;n&#253; &#250;ryvok zo &#269;l&#225;nku o pokoji a pomalej k&#225;ve bez reklamy.</p>
        <div class="subscription-widget-wrap-editor"><div class="subscription-widget">Subscribe now</div></div>
      ]]></content:encoded>
    </item>
  </channel>
</rss>`

describe('parseSubstackFeed', () => {
  it('decodes Slovak HTML entities and formats Slovak dates', () => {
    const posts = parseSubstackFeed(SAMPLE_XML, 3)
    expect(posts).toHaveLength(2)
    expect(posts[0].title).toBe('O tichu a žurnáli')
    expect(posts[0].excerpt).toBe('Krátky opis s dĺžkou nad dvadsaťpäť znakov.')
    expect(posts[0].dateLabel).toContain('2026')
    expect(posts[0].link).toBe('https://dominikzazo.substack.com/p/o-tichu')
  })

  it('falls back to content:encoded when description is too short and strips Substack widgets', () => {
    const posts = parseSubstackFeed(SAMPLE_XML, 3)
    expect(posts[1].excerpt).toContain('Toto je skutočný úryvok zo článku')
    expect(posts[1].excerpt).not.toContain('Subscribe now')
  })

  it('returns empty array on malformed XML', () => {
    expect(parseSubstackFeed('not xml', 3)).toEqual([])
  })
})
