# Sarkisian Dental Clinic — Portfolio Demo

> **Portfolio demo, not a live clinic website.** This repository is an open-source demonstration of a production-style dental clinic website built with Next.js. It was adapted from a real project. The original project's source code is not published here, by agreement with the client. All clinic information shown here (doctors, address, phone, photos, social links) is demo content.

**Live demo:** https://dental-clinic-production.vercel.app/
**Original website (for reference only):** https://sdc.in.ua/

## Features

- Five languages with their own URLs: English (`/`), Ukrainian (`/uk`), French (`/fr`), German (`/de`), Italian (`/it`)
- Treatment service pages, one per service, with dynamic routes
- Concern menu: the visitor picks a problem and the upper or lower jaw
- Booking form with Zod validation and a honeypot field against bots
- Light and dark themes; animations respect `prefers-reduced-motion`
- SEO: metadata and `hreflang` per language, sitemap, `robots.txt`, JSON-LD for the clinic and FAQ
- Unit tests (Vitest) and end-to-end tests (Playwright)

## Tech stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- GSAP and ScrollTrigger for animations
- Zod 4 for validation
- Vitest, Playwright, ESLint

## Project structure

```text
app/
  (en)/           English routes, served at /
  (uk)/           Ukrainian routes, served at /uk
  (fr)/           French routes, served at /fr
  (de)/           German routes, served at /de
  (it)/           Italian routes, served at /it
  api/contact/    Booking request endpoint
  sitemap.ts      Sitemap for all languages
  robots.ts       robots.txt
components/       Page sections, forms, header, language switch
lib/
  i18n.ts         UI strings and per-language metadata
  content.ts      Services, steps, FAQ and team content
  translations/   French, German and Italian strings and content
  services.ts     Service slugs and service page routes
  schema.ts       Zod schema for booking requests
  leads.ts        Telegram delivery
  site.ts         Clinic details (demo data)
public/           Images and logo
tests/            Unit tests (tests/unit) and end-to-end tests (tests/e2e)
```

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run test
npx playwright install chromium   # first run only
npm run test:e2e
```

## Configuration

The demo runs without any secrets. Optional environment variables go into `.env.local`, which must never be committed:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, sitemap and structured data |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token for forwarding booking requests |
| `TELEGRAM_CHAT_ID` | Telegram chat that receives booking requests |

If the Telegram variables are not set, booking requests are validated but nothing is forwarded.

## Adding a language

1. Add the UI strings and content in `lib/translations/<code>.ts`.
2. Register the language in `lib/i18n.ts` (`Locale`, `LOCALES`, `ui` and `localeMeta`) and in `lib/content.ts`.
3. Add the service slugs for the language in `lib/services.ts`.
4. Create the route group `app/(<code>)/` with a root layout, the home page and the service page.

## Deployment

The project is deployed on Vercel. Next.js is detected automatically. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL.
