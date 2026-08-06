# Urbano Gents

Premium men's fashion e-commerce + admin panel.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- PostgreSQL + Prisma
- NextAuth (admin credentials)
- IntaSend (M-Pesa + card) for normal checkout
- WhatsApp handoff for Sale catalogue orders

## Setup

1. Ensure PostgreSQL is running and create a database:

```bash
createdb urbano_gents
```

2. Copy env and edit if needed:

```bash
cp .env.example .env
```

3. Install, push schema, seed:

```bash
npm install
npm run db:setup
```

4. Start the app:

```bash
npm run dev
```

- Storefront: http://localhost:3000
- Admin: http://localhost:3000/admin
- Default admin: `admin@urbanogents.com` / `admin123`

## Payments

Set IntaSend keys in `.env`:

- `INTASEND_PUBLIC_KEY`
- `INTASEND_SECRET_KEY`
- `INTASEND_WEBHOOK_SECRET`
- `INTASEND_TEST_MODE=true` for sandbox

Without keys, checkout simulates payment in development and redirects to the success page.

Webhook endpoint: `POST /api/payments/intasend`

## Scripts

- `npm run dev` — development server
- `npm run build` / `npm start` — production
- `npm run db:push` — sync Prisma schema
- `npm run db:seed` — seed admin, categories, sample products
