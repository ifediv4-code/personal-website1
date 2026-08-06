# Steeven Xself — Personal Business Hub

A premium personal website built as a real business hub: portfolio, services, blog and
contact, not just a static resume. Dark by default, Apple-inspired, black/white with a
signal-blue accent.

**Stack:** React 18 · TypeScript · Tailwind CSS · Framer Motion · React Router · Lucide Icons · Vite

---

## Getting started

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build      # type-checks and builds the production bundle to /dist
npm run preview    # serves the production build locally
```

## Project structure

```
src/
  components/
    layout/     Navbar, Footer, BackToTop, PageTransition
    ui/         Button, Badge, GlassCard, Reveal, SectionHeading, PlaceholderArt, GradientOrb
    cards/      ProjectCard, ServiceCard, BlogCard — the repeating card patterns
    sections/   Larger composed sections (Hero, Stats, Timeline, etc.), grouped by page
  data/         projects.ts, services.ts, blog.ts, timeline.ts — all your real content lives here
  hooks/        useCountUp, useTypewriter, usePageMeta
  pages/        One file per route: Home, About, Projects, Services, Blog, Contact, NotFound
  lib/          Small shared helpers (cn, formatDate)
  types/        Shared TypeScript interfaces
```

## Customizing your content

Everything you'll want to change day-to-day lives in `src/data/`:

- **`projects.ts`** — add/edit/remove project cards. Each project just needs a title,
  description, tech list, status (`'In Progress'` or `'Completed'`), and optional
  `liveUrl`/`githubUrl`. Set `featured: true` to have it show on the homepage.
- **`services.ts`** — the six service cards. `icon` must match a Lucide icon name
  already imported in `src/components/cards/ServiceCard.tsx` (add more there if needed).
- **`blog.ts`** — blog post previews. Currently these are cards only; wire up
  `react-router-dom` routes like `/blog/:id` when you're ready to add full post pages.
- **`timeline.ts`** — the About page timeline and the "currently learning" skill tags.

Your name, email and social links are set in a few places — search for
`steevenxself.dev`, `hello@steevenxself.dev`, and the social URLs in
`src/components/layout/Footer.tsx` and `src/pages/Contact.tsx`, and replace them with
your own.

## Design tokens

All colors, fonts, radii, shadows and animation timings are defined once in
`tailwind.config.ts`. Change a value there and it updates everywhere:

- `colors.signal` — the accent blue (`#0A84FF` → `#5AC8FA` gradient)
- `colors.base` / `colors.surface` / `colors.ink` — background and text tones
- `fontFamily.display` / `.body` / `.mono` — Space Grotesk, Inter, JetBrains Mono

## Placeholder artwork

Project and blog thumbnails are generated entirely in SVG (`PlaceholderArt.tsx`) — no
external images, no licensing concerns, and nothing to download. When you have real
screenshots, swap the `<PlaceholderArt />` usage in `ProjectCard.tsx` / `BlogCard.tsx`
for a real `<img src="..." loading="lazy" alt="..." />`.

## Contact form

The form in `src/pages/Contact.tsx` validates input and shows a success state, but it
doesn't send email yet — there's no backend. Before going live, connect it to a real
form endpoint. The simplest options:

- [Formspree](https://formspree.io) — drop-in, no backend needed
- [Resend](https://resend.com) — if you want full control via a small API route
- Your own serverless function

The exact spot to wire this up is commented in `handleSubmit`.

## SEO notes

`index.html` ships with title, meta description, Open Graph tags and JSON-LD structured
data, and `usePageMeta` updates the title/description per route as people navigate.
That said, this is a client-rendered single-page app: a search crawler's *first*
snapshot of any route other than `/` will still see the homepage's meta tags until
JavaScript runs. For the strongest SEO, consider:

- Prerendering the built site (e.g. `vite-plugin-ssr`, `vite-prerender-plugin`, or a
  static host that prerenders routes), or
- Moving to a framework with SSR/SSG built in (Next.js, Astro, Remix) if SEO across
  every page is critical from day one.

Either works fine with the components and design system already built here.

## Accessibility

- Visible focus rings on every interactive element
- `prefers-reduced-motion` is respected — animations are effectively disabled for users
  who've asked for that at the OS level
- Skip-to-content link, semantic landmarks, labeled form fields with inline errors
- Color contrast checked against the dark background for body and muted text

## Deploying

This is a standard Vite app — `npm run build` outputs a static `/dist` folder that
deploys as-is to Vercel, Netlify, Cloudflare Pages, or any static host. If you deploy to
a host that doesn't rewrite unknown routes to `index.html`, add that rewrite rule so
routes like `/about` don't 404 on a hard refresh.
