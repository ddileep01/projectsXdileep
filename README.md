# Dileep — portfolio

One-page portfolio built with Next.js (App Router). Dark, uppercase display type, full-screen video hero.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Editing

All text and media paths live in [`lib/content.ts`](lib/content.ts), one block per section, in page order:

`nav` → `hero` → `reel` → `statement` → `gallery` → `features` → `work` → `faq` → `closing` → `footer`

Put photos and videos in `public/media/` and set their paths (e.g. `"/media/hero.mp4"`).
Any media left as `""` shows a striped placeholder.

Each section has its own component in [`components/`](components/); shared animations are in
[`components/motion.tsx`](components/motion.tsx).
