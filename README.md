# Techvalor Ent: marketing site

Single-page marketing site built with Next.js 15 (App Router) and Tailwind CSS 3. Light, editorial layout.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint     # type-check
```

Requires Node 18.18+. Keep `typescript` on v5 (Next 15 does not support TypeScript 7).

## Edit content (one file)

Everything lives in [`src/config/site.ts`](src/config/site.ts): theme colors, company details, nav, hero copy, services, tech list, process steps, clients, partners, testimonials and products.

Replace these placeholders before launch:
- `site.url`, `socials`
- `testimonials` (all fictional, hidden for now; replace them, then set `showTestimonials` to `true`)

## Client screenshots

Images live in `public/clients/` at 1200x750. Add one and set the client's `image` field; clients without an image are listed as text under "Also".

## Products

The product content is kept in `products` in `site.ts` but has no section on the page. The previous Products component is in git history (commit `c486889`) and used the old design, so it would need restyling.

## Contact form

`src/app/api/contact/route.ts` validates and logs only, so no email is sent yet. Wire it to email (Resend, SendGrid, SMTP), a CRM, or a Slack webhook.

## Structure

```
src/app           layout (SEO, JSON-LD, font), page, API route
src/components    Header, Work, Contact, Footer, Logo
src/config        site.ts (all content + theme)
public/clients    client website screenshots
```

## Deploy

- **Vercel (easiest):** push to GitHub, import the repo, deploy. Set `site.url` first.
- **Self-host / VPS:** `npm run build && npm start` behind Nginx (port 3000), managed with PM2.
- **Docker:** use the standard Next.js `node:22-alpine` multi-stage build.
