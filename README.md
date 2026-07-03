# Little Dutch Boy Bakery — Marketing Site

Concept marketing site for [Little Dutch Boy Bakery](https://littledutchboybakery.com) — European-style gourmet cookie tins baked in Draper, Utah since 1973.

Live at **https://littledutchboybakery.itsmenate.com**

## Stack

- Next.js (App Router, static export of all routes)
- Tailwind CSS v4
- Framer Motion (scroll reveals, page transitions, preloader)
- Lenis smooth scrolling
- Product photography served from the bakery's Shopify CDN; ordering links out to their store

## Pages

- `/` — hero, featured tins, story teaser, retailers, testimonials, gifting CTA
- `/cookies` — full filterable collection
- `/cookies/[handle]` — 11 product detail pages
- `/our-story` — family history timeline
- `/contact` — contact cards + retailer band

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000
