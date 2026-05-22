# ABC Charcoal Shawarma — Sainikpuri

Premium editorial site (marquet.nyc-style) for ABC Charcoal Shawarma, built with Next.js 15, Tailwind, Framer Motion, Lenis (smooth scroll), and React Three Fiber for a 3D scroll-driven shawarma rotisserie in the hero.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS (custom cream / char / ember palette)
- Framer Motion (section reveals, sticky parallax)
- Lenis (smooth inertia scroll)
- React Three Fiber + drei + three (procedural 3D shawarma spit, ember particles, scroll-driven camera)
- GSAP available for future scroll-pin sequences

## Structure
- `app/` — root layout, page, globals
- `components/` — Nav, Hero, Marquee, Story, Menu, Reviews, Visit, Footer, Shawarma3D, SmoothScroll
- `lib/data.ts` — single source of truth for menu, reviews, address, hours, links

## Placeholders to replace once assets arrive
- Logo (currently just "ABC" wordmark in nav)
- Real food photography (Story + Visit sections use gradient placeholders)
- Swiggy / Zomato / Instagram URLs (set to `#` in `lib/data.ts`)
- Menu prices (not displayed yet — add when provided)
- Founding year for "Since …" line in hero

## The 3D piece
`components/Shawarma3D.tsx` builds a procedural vertical rotisserie:
- Steel spit + cap + drip plate
- 42 layered tapered rings forming the meat cone, with per-ring char-gradient colours
- A caramelised highlight torus near the centre
- Floating ember particle system at the base
- Camera rig that pulls in as you scroll the hero
- Idle slow rotation, scroll-accelerated spin

No external 3D assets needed — fully procedural, ships with the bundle.
