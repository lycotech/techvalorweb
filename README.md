# Techvalor Ent: marketing site

Single-page, dark-mode-first marketing site. Next.js 15 (App Router), Tailwind CSS 3, Framer Motion, GSAP ScrollTrigger, Lenis smooth scroll. The hero globe and particle network are a lightweight custom canvas, with no heavy 3D dependency.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint     # type-check
```

Requires Node 18.18+. Keep `typescript` on v5 (Next 15 does not support TypeScript 7).

## Edit content (one file)

Everything lives in [`src/config/site.ts`](src/config/site.ts): theme colors, company details, nav, hero copy, services, products (KPIs and chart data), tech stack, process steps, stats, code sample, testimonials, footer and terminal commands.

Replace these placeholders before launch:
- `site.url`, `email`, `phone`, `whatsapp` (international format, no `+`), `socials`
- Stats numbers and testimonials (all fictional)
- `public/`: logo files are in place (`logo-wide.png`, `logo-full.png`); swap in a dedicated 1200x630 OG image if you like

## Hidden: Products section

The code and content are kept (`Products.tsx`, `products` in `site.ts`). To restore it, uncomment the import and `<Products />` in `src/app/page.tsx`, add `{ label: "Products", href: "#products" }` to `nav`, and optionally add back the footer column (widen the footer grid to four columns) and the `products` terminal command.

## Contact form

`src/app/api/contact/route.ts` validates and logs only. Wire it to email (Resend, SendGrid, SMTP), a CRM, or a Slack webhook.

## Easter egg

Type `help` anywhere, press `Ctrl/Cmd + K`, or enter the Konami code to open the terminal palette.

## Structure

```
src/app                   layout (SEO, JSON-LD, fonts), page, API route
src/components            Intro, Cursor, Navbar, Terminal, SmoothScroll
src/components/sections   Hero ... Footer
src/components/ui         Reveal, TiltCard, Magnetic, Counter, ...
src/config/site.ts        all content + theme
```

## Accessibility and performance

Semantic landmarks, keyboard-operable tabs and menu, visible focus rings, `aria` labels on diagrams, and `prefers-reduced-motion` support (Lenis, intro, cursor, canvas and animations are disabled or simplified). The custom cursor appears only on fine pointers. Run Lighthouse after deploying to confirm your targets.

## Deploy

- **Vercel (easiest):** push to GitHub, import the repo, deploy. Set `site.url` first.
- **Self-host / VPS:** `npm run build && npm start` behind Nginx (port 3000), managed with PM2.
- **Docker:** use the standard Next.js `node:22-alpine` multi-stage build.
