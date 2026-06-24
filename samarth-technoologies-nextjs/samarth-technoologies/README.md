# Samarth Technoologies — Website

A modern, fast, SEO-friendly Next.js rebuild of the Samarth Technoologies website
(ISO / HACCP / GMP / BRC / food-safety certification consultancy, Pune).

> **About the logo:** the original site's logo is hosted on the previous web
> builder's image CDN and could not be downloaded in this environment (the
> domain wasn't reachable from the build sandbox). The header/footer currently
> use a small SVG "certification seal" mark + text wordmark as a stand-in so
> the site has *something* in that brand color, sized correctly. **Drop your
> real logo file into `/public/logo.png` (or `.svg`) and swap it into
> `components/Header.jsx` and `components/Footer.jsx`** — see "Updating the
> logo" below. Nothing else in the design depends on the placeholder.

---

## Tech stack

- **Next.js 14** (App Router) + React 18
- **Tailwind CSS** for styling
- No database — all content lives in plain JS config/data files
- Deployment target: **Vercel**

---

## Project structure

```
app/                          Routes (App Router)
  layout.js                   Root layout: fonts, header, footer, global JSON-LD
  page.js                     Home page
  about-us/page.js
  our-team/page.js
  consultancy-services/
    page.js                   Services index
    [slug]/page.js            One page per service, generated from data/services.js
  food-safety/page.js
  careers/page.js
  contact-us/page.js
  admin/seo/page.js           Internal SEO control panel (see below)
  sitemap.js                  Auto-generates /sitemap.xml
  robots.js                   Auto-generates /robots.txt
  icon.svg                    Favicon
  globals.css

components/                   Reusable UI (Header, Footer, ServiceCard, ContactForm, ...)
config/
  site.config.js              Company identity, address, phone, GST/PAN/Udyog Aadhar — EDIT HERE
  seo.config.js                Page-wise SEO (title/description/keywords/OG) — EDIT HERE
data/
  services.js                  All 14 consultancy services (slug, copy) — EDIT HERE
utils/
  seo.js                       Turns seo.config.js entries into Next.js metadata
public/
  images/og-default.svg        Default social-share image (replace with a branded PNG)
```

---

## Setup

```bash
npm install
npm run dev       # http://localhost:3000
```

## Build & test production output

```bash
npm run build
npm run start
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables
   are required.
4. Click **Deploy**. Every push to your main branch redeploys automatically.
5. Once you have your production domain, update `url` in
   `config/site.config.js` so canonical URLs, sitemap and Open Graph tags
   point at the right domain, then redeploy.

---

## Updating the logo

1. Save your logo file (the exact, unmodified file) into `public/logo.png`
   (or `public/logo.svg`).
2. In `components/Header.jsx`, replace the `<SealMark ... />` + text block
   inside the `Link` with:
   ```jsx
   import Image from "next/image";
   // ...
   <Image src="/logo.png" alt="Samarth Technoologies" width={160} height={40} priority />
   ```
3. Repeat the same swap in `components/Footer.jsx` if you want the real logo
   there too (the seal mark can stay as a small decorative motif elsewhere on
   the site — it's used throughout as the site's signature icon, separate
   from the company logo).
4. Do not crop, stretch or recolor the file — only set `width`/`height` that
   match its real aspect ratio.

---

## Updating SEO / metadata

All SEO lives in **`config/seo.config.js`**, one object per page:

```js
{
  slug: "/about-us",
  title: "...",          // <title>
  description: "...",    // meta description
  keywords: "...",       // meta keywords
  canonical: "/about-us",
  ogTitle: "...",
  ogDescription: "...",
}
```

- Edit the fields directly — changes apply on next build/deploy.
- To add SEO for a brand-new static page, copy an existing object, change
  `slug`/`canonical`, and call `buildMetadata("/your-slug")` from
  `utils/seo.js` in that page's `export const metadata`.
- Consultancy-service pages (`/consultancy-services/[slug]`) generate their
  SEO automatically from `data/services.js` — you only need to edit copy in
  one place for those.
- The Organization/LocalBusiness JSON-LD block (shown on every page) is
  generated from `organizationJsonLd` in the same file, pulling address/phone
  from `config/site.config.js`.
- **`/admin/seo`** shows every page's SEO entry in one place for review, with
  **Copy JSON** and **Download JSON** buttons. It's a read-only viewer for
  local/dev use (marked `noindex` so it won't appear in search results) — the
  source of truth is always `config/seo.config.js` itself.
- `sitemap.xml` and `robots.txt` are generated automatically by
  `app/sitemap.js` and `app/robots.js` from the same route list — no manual
  XML editing needed.

---

## Editing company info (address, phone, GST/PAN, team, credentials)

Everything is in **`config/site.config.js`**: company name, founder bio &
qualifications, team members, phone/email/WhatsApp, address, and statutory
numbers (GST, PAN, Udyog Aadhar, QCI membership). Change a value once here and
it updates the header, footer, About page, Team page and Contact page
automatically.

## Editing services

Each consultancy service (ISO 9001, HACCP, GMP, BRC, etc.) is one object in
**`data/services.js`** — `slug`, `category`, `name`, `tagline`, `summary` and
`body` (an array of paragraphs). Add a new object to add a new service page;
delete one to remove it. The services index, homepage grid, footer links and
sitemap all read from this one file.

## Editing general content / copy

Page copy that isn't service-specific (hero headline, "why choose us" list,
process steps, industries served) lives directly in each page file under
`app/`, e.g. `app/page.js` for the homepage. It's plain JSX/text — edit
in place.

---

## Performance & SEO notes

- Fonts are loaded via `next/font/google` (self-hosted, no extra network
  request, no layout shift).
- Images should be added through `next/image` for automatic optimization —
  the contact/about pages currently use text and SVG only since no source
  photos were available from the original site backup.
- Semantic HTML and a single `<h1>` per page are used throughout.
- `prefers-reduced-motion` is respected — animations (the hero seal, orbiting
  labels) are disabled for users who request reduced motion.
- `sitemap.xml` and `robots.txt` are generated at build/request time so they
  always match the live route list.
