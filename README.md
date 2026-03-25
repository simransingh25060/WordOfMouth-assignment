# Narasimham Tablet — Product Page

This is my submission for the FE Intern assignment at **TheWordofMouth**. The task was to build a product description page for Sitaram Ayurveda's Narasimham Tablet and come up with multiple creative takes on the review/social proof section.

I went with a Vite + React + TypeScript setup and used Tailwind CSS for styling. For icons I picked Lucide React, and Framer Motion handles the scroll animations.

## What I built

The page has a clean product hero section at the top (image, price, add-to-cart, trust badges, live viewer count) followed by **4 different review section designs** that you can switch between using the tabs:

1. **Editorial Grid** — warm off-white background, two-column card layout, underline filter tabs
2. **Featured Hero** — one big highlighted review on a dark card, then a stacked list below it
3. **Community Wall** — masonry/Pinterest-style layout where each card gets a different colored top border
4. **Dark Editorial** — dark background with a sticky rating summary sidebar and review cards next to it

I studied the three reference links (face-oil, designs-six-iota, jewelryyyy on Vercel) pretty closely and tried to pick up on what makes them feel polished — stuff like consistent border radius, thoughtful color palettes, proper font pairing, and small details like hover states and spacing.

For fonts I'm using DM Serif Display for the big headings, Instrument Serif for the italic quotes in the featured review, and Space Grotesk as the body font. I think the combination gives it a more editorial, hand-crafted feel.

## How to run it

```bash
npm install
npm run dev
```

Then open localhost in your browser.

## Folder structure

```
src/
├── App.tsx                  — main layout + tab switching
├── index.css                — tailwind imports + font setup
├── main.tsx                 — entry point
├── components/
│   ├── Header.tsx           — navbar with Sitaram logo
│   ├── ProductHero.tsx      — product image, price, CTA
│   ├── LiveCounter.tsx      — live viewer + purchase count
│   ├── StarRating.tsx       — reusable star rating component
│   ├── ReviewVariation1.tsx — editorial grid
│   ├── ReviewVariation2.tsx — featured hero + stacked list
│   ├── ReviewVariation3.tsx — masonry community wall
│   └── ReviewVariation4.tsx — dark editorial with sidebar
└── data/
    └── reviewsData.ts       — 48 mock reviews + live stats
```

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Google Fonts (DM Serif Display, Space Grotesk, Instrument Serif)
