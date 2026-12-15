# MOAS BD Website (moasbd.com)

Next.js 15 static website — Bangla (main) + English (`/en`), SEO-ready.

## Run on your computer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site is created in the /out folder
```

Node.js 18.18+ (20 or 22 recommended).

## Go live

**Option A — cPanel / shared hosting:** run `npm run build`, then upload everything *inside* the `out/` folder to `public_html`.

**Option B — Vercel (free, easiest):** push this folder to GitHub → import it on vercel.com → add the domain `moasbd.com`.

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, social links, stats | `data/site.js` |
| Services (text, FAQs, SEO title/description) | `data/services.js` |
| Location pages, reviews, team, client work, results, packages | `data/content.js` |
| Bangla blog posts | `data/blog-bn.js` |
| English blog posts | `data/blog-en.js` |
| Menu / button text | `lib/i18n.js` |
| Colours, fonts, spacing | `app/globals.css` (top of file) |
| Images | `public/` |

**New blog post:** copy one object in `data/blog-bn.js`, change `slug`, `title`, `metaDesc`, `body`. It appears on the blog page and in the sitemap automatically.

## Before launch — checklist

1. Check the Facebook page URL in `data/site.js` (`social.facebook`).
2. Confirm each client in `results` (`data/content.js`) is OK being named.
3. Google Search Console → add `moasbd.com` → paste the verification code in `app/layout.jsx` → submit `https://moasbd.com/sitemap.xml`.
4. Google Business Profile → set website to `https://moasbd.com`.
5. Facebook page & Instagram bio → change website link to `moasbd.com`.
6. Old site `moasbd.site` → 301 redirect to `moasbd.com` so its ranking passes over.
7. Add Google Analytics / Meta Pixel if you want tracking.

## SEO already built in

- Unique title + description on every page (Bangla and English)
- `hreflang` between Bangla and English pages, canonical URLs
- Schema: ProfessionalService/LocalBusiness, WebSite, Service, FAQPage, BreadcrumbList, BlogPosting
- `sitemap.xml`, `robots.txt`, web manifest, favicons, Open Graph share image
- 8 service pages, 3 location pages (Mymensingh, Dhaka, Bangladesh), 11 Bangla + 3 English blog posts
- Static HTML — very fast, works on any hosting
