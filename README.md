# Deniz Tattoos — Artist Portfolio

Portfolio website for a fine line and illustrative tattoo artist in Antalya, Turkey.

**Live:** [deniztattoos.com](https://www.deniztattoos.com)

## Features

- Three languages (Turkish, English, Dutch) with a language switcher
- Project gallery with a lightbox and a featured "filmstrip" showcase
- Booking request with an appointment-type picker, sent straight to WhatsApp
- Technical SEO: per-page titles and metadata, structured data, sitemap and robots, Open Graph image
- Security headers and compressed gallery images for launch
- WebGL shader background (Paper Shaders) and Framer Motion animations, tuned for mobile

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion / visuals | Framer Motion, Paper Shaders |
| Icons | Phosphor Icons |
| Hosting | Vercel |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structure

```
src/app/          home, hakkimda (about), projeler (projects), iletisim (contact),
                  sitemap.ts, robots.ts, Open Graph image
src/components/   sections, gallery, lightbox, navigation
src/lib/i18n.ts   tr / en / nl dictionaries
public/tattoo/    gallery images
```

---

Built by [Ulaş Çetin](https://github.com/ulsctnn) · [HypTech Studio](https://hyptech.studio)
