# ODL Tech — Computers & Electronics E-Commerce Platform

Production-grade e-commerce platform built for the Bangladesh tech retail market with Next.js App Router, TypeScript, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework**: Next.js (App Router, TypeScript, Server Components & Server Actions)
- **Styling**: Tailwind CSS v4 + Lucide Icons
- **Database & Auth**: Supabase (Postgres, Auth, Storage, Row Level Security)
- **State & Validation**: Zustand, React Hook Form, Zod
- **i18n**: `next-intl` (English `en` & Bangla `bn`)
- **Payments**: Cash on Delivery (COD), SSLCommerz (Sandbox/Live), bKash (Sandbox/Live)
- **Email**: Resend
- **Testing**: Vitest (unit) & Playwright (e2e)

## Getting Started (Local)

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment**:
   Copy `.env.example` to `.env.local` and fill in your Supabase, Resend, and payment sandbox credentials.

3. **Apply Supabase migrations**:
   Apply all SQL files in `supabase/migrations/` (`0001` through `0007`) via `supabase db push` or the Supabase SQL Editor.

4. **Seed the database (idempotent)**:

   ```bash
   npm run seed
   ```

5. **Run development server**:
   ```bash
   npm run dev
   ```

## Verification Commands

```bash
npm run lint
npm test
npm run build
npm run test:e2e
```

## Vercel Deployment Guide (Preview & Production)

1. **Connect Repository**: Import the Git repository into Vercel.
2. **Environment Variables**: Add all keys from `.env.example` in Vercel Project Settings -> Environment Variables (separate values for Preview vs Production).
   - Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://odltech.com`).
   - Keep `SSLCOMMERZ_IS_LIVE="false"` and sandbox `BKASH_BASE_URL` on Preview deployments.
3. **Database & Storage**:
   - Run `supabase/migrations/0001_*.sql` – `0007_*.sql` against your production Supabase project.
   - Run `npm run seed` once against production (or stage).
4. **Deploy**: Push to a feature branch for Vercel Preview, and merge to `main`/`master` for Production.

## Final QA Checklist

- [x] Bilingual toggle (`EN` / `বাংলা`) + BDT (`৳`) numeral formatting
- [x] Live autocomplete search (`/api/search`)
- [x] Category & spec sidebar filters with URL-synced state
- [x] Product Detail gallery zoom, variants, EMI, loyalty preview, Q&A, Reviews, JSON-LD
- [x] Compare (up to 4 items, difference highlight) & Wishlist
- [x] PC Builder with live socket/DDR/form-factor/wattage compatibility & Add All to Cart
- [x] Cart + Coupon validation + Checkout (Division > District > Upazila, Home Delivery vs Store Pickup, COD/bKash/SSLCommerz)
- [x] Order Tracking (`/track-order`), Customer Account (`/account`), Admin Panel (`/admin`)
- [x] `sitemap.xml`, `robots.txt`, PWA `manifest.webmanifest`, error/loading/404 boundaries
