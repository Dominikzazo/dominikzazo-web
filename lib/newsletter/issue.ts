// Render osobného hromadného listu pre odberateľov zápiskov:
// čistý listový štýl (bez kartičiek, bez angličtiny, bez dlhých pomlčiek),
// podpora odkazov cez linkify (URL aj [text](url)).

import { footerHtml, footerText } from './footer'
import { linkifyHtml, linkifyText } from './linkify'

export interface Issue {
  subject: string
  body: string
  greeting?: boolean
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function paragraphsHtml(text: string): string {
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const inner = block
        .split('\n')
        .map((line) => linkifyHtml(line.trim()))
        .join('<br/>')
      return `<p style="margin:0 0 16px;font:400 16px/1.7 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#262626;">${inner}</p>`
    })
    .join('')
}

export function renderIssueText(issue: Issue, name: string, unsubUrl?: string): string {
  const plain = issue.body
    .split('\n')
    .map((l) => linkifyText(l))
    .join('\n')
    .trim()
  const greeting = issue.greeting === false ? '' : `Ahoj ${name},\n\n`
  return `${greeting}${plain}\n\nDominik\n\n${footerText(unsubUrl)}`
}

export function renderIssueHtml(
  issue: Issue,
  nameToken: string,
  avatarUrl?: string,
  unsubUrl?: string,
): string {
  const avatar = avatarUrl
    ? `<img src="${esc(avatarUrl)}" alt="Dominik Žažo" width="36" height="36" style="width:36px;height:36px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:10px;"/>`
    : ''
  const greeting =
    issue.greeting === false
      ? ''
      : `<p style="margin:0 0 18px;font:400 16px/1.7 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#262626;">Ahoj ${nameToken},</p>`

  return `<!doctype html><html lang="sk"><body style="margin:0;padding:0;background:#ffffff;color:#171717;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
    <tr><td align="center" style="padding:36px 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;text-align:left;">

        <tr><td style="padding-bottom:18px;border-bottom:1px solid #e7e5e4;">
          ${avatar}<span style="font:700 15px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#171717;vertical-align:middle;">Dominik Žažo</span>
        </td></tr>

        <tr><td style="padding-top:26px;">
          ${greeting}
          ${paragraphsHtml(issue.body)}
          <p style="margin:24px 0 0;font:600 15px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#171717;">Dominik</p>
        </td></tr>

        <tr><td style="padding:32px 0 0;">
          ${footerHtml(unsubUrl)}
        </td></tr>

      </table>
    </td></tr>
  </table></body></html>`
}
