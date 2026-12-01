# Projektový kontext: dominikzazo-web (`dominikzazo.sk`)

## Účel a sekcie
- Osobný web a newsletter hub Dominika Žaža (Zóna A — čistý bezplatný Vercel Hobby účet za 0 €).
- Hlavná stránka (`app/page.tsx` -> `components/landing/LandingPage.tsx`): sticky hlavička, Hero s interaktívnym balíčkom príbehových fotiek (`HeroStoryDeck.tsx`) a pill odberom, tmavá sekcia s interaktívnou Kofola animáciou inflácie (`KofolaInflationDemo.tsx`) a 4 piliermi (Vzťahy, Viera, Práca, Peniaze), 3 najnovšie zápisky zo Substack RSS (`lib/substack.ts`, ISR 3600s), sekcia O mne a tmavý footer.
- Zachované podstránky a API: členská sekcia (`/clenska`), samostatný `/newsletter` s double opt-in Resend systémom, `/slow-life` checklist a `/admin/newsletter`. Pôvodný 7-sekciový bento web je zálohovaný v lokálnej vetve `backup/old-bento-web`.

## Vizuálny štýl
- Čistý monochromatický minimalizmus bez tieňov na kartách a tlačidlách (`1px` okraje `stone-200` a `zinc-800`).
- Povrchy: čisto biela (`#ffffff`), jedna kontrastná tmavá sekcia (`#0a0a0b`) a tmavý footer (`neutral-900`). Teplo prinášajú reálne fotky.
- Typografia: `Instrument Sans` pre nadpisy (`font-heading`), `Inter` pre UI a text (`Lora` a `Caveat` ostávajú načítané pre podstránky `/clenska` a `/newsletter`).
- Tón: ľudský, priamy, krátke vety, tykanie, bez dlhých pomlčiek, dolných úvodzoviek a slova „krypto“.
