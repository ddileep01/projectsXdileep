# Dileep — portfolio

One-page portfolio built with Next.js (App Router). Dark, uppercase display type, full-screen video hero.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Editing

All text and media paths live in [`lib/content.ts`](lib/content.ts), one block per section.

The site has five pages. The header, and the contact panel + footer, are shared by all of them ([`app/layout.tsx`](app/layout.tsx)).

| Page | File | Sections (content blocks) |
| --- | --- | --- |
| Home `/` | [`app/page.tsx`](app/page.tsx) | `hero`, `statement`, `features` (the four paths) |
| Work `/work` | [`app/work/page.tsx`](app/work/page.tsx) | `pages.work`, `dayJob`, `code` (live GitHub) |
| About `/about` | [`app/about/page.tsx`](app/about/page.tsx) | `pages.about`, `journey`, `origin`, `faq` |
| Creative `/creative` | [`app/creative/page.tsx`](app/creative/page.tsx) | `pages.creative`, `clips`, `reel` |
| FXBazaar `/fxbazaar` | [`app/fxbazaar/page.tsx`](app/fxbazaar/page.tsx) | `pages.fxbazaar` (incl. ordering steps), `work` |

Menu links are in `nav`; the contact panel is `closing`; the footer is `footer`.

Put photos and videos in `public/media/` and set their paths (e.g. `"/media/hero.mp4"`).
Any media left as `""` shows a striped placeholder.

Each section has its own component in [`components/`](components/); shared animations are in
[`components/motion.tsx`](components/motion.tsx).
