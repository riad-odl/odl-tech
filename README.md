# ODL Tech — Computers & Electronics E-Commerce Platform

Production-grade e-commerce platform built for the Bangladesh tech retail market with Next.js App Router, TypeScript, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework**: Next.js (App Router, TypeScript, Server Components & Server Actions)
- **Styling**: Tailwind CSS v4 + Lucide Icons
- **Database & Auth**: Supabase (Postgres, Auth, Storage, Row Level Security)
- **State & Validation**: Zustand, TanStack Query, React Hook Form, Zod
- **i18n**: `next-intl` (English `en` & Bangla `bn`)
- **Payments**: Cash on Delivery (COD), SSLCommerz (Sandbox), bKash (Sandbox)
- **Email**: Resend
- **Testing**: Vitest (unit) & Playwright (e2e)

## Project Structure

- `/app` — App Router pages, layouts, and API routes
- `/components` — Reusable UI and feature components
- `/lib` — Utilities, Supabase clients, theme tokens, formatters
- `/server` — Server actions and business logic
- `/types` — TypeScript definitions and generated Supabase database types
- `/supabase/migrations` — Postgres schema, triggers, indexes, and RLS policies
- `/scripts/seed` — Idempotent database seeders

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment**:
   Copy `.env.example` to `.env.local` and fill in your Supabase, Resend, and payment sandbox credentials.

3. **Run Supabase migrations**:
   Apply all SQL files in `supabase/migrations/` in order via Supabase CLI (`supabase db push`) or the Supabase SQL Editor.

4. **Seed the database**:

   ```bash
   npm run seed
   ```

5. **Run development server**:

   ```bash
   npm run dev
   ```

6. **Run checks**:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
