# BOH — Kitchen Ordering App

## What this is

A SaaS MVP that replaces kitchen ordering chaos (whiteboards, WhatsApp) with a simple digital workflow.

**Core loop:**
1. Kitchen staff scan a QR code → mobile page → submit order requests
2. Admin reviews requests → groups by supplier → generates order → sends email

## Tech Stack

- **Next.js 16** App Router, TypeScript strict mode
- **Supabase** — Postgres, Auth, Realtime, RLS
- **Tailwind CSS v4** + **shadcn/ui**
- **Resend** — transactional email for supplier orders
- **Stripe** — payments (not yet implemented)
- **Hosting** — Hostinger

## Folder Structure

```
app/
  (admin)/          # Protected admin routes (auth guard in layout)
    dashboard/      # Pending order requests (realtime)
    orders/         # Purchase order history
    products/       # Product catalogue management
    suppliers/      # Supplier management
  kitchen/[token]/  # Public QR kitchen interface — NO login required
  login/            # Admin auth
  api/auth/callback/ # Supabase OAuth callback
components/
  admin/            # Admin-specific components (nav, forms, modals)
  kitchen/          # Kitchen staff components (product cards, quantity stepper)
  ui/               # shadcn/ui primitives
lib/
  supabase/
    client.ts       # Browser client (createBrowserClient)
    server.ts       # Server client (createServerClient + cookies)
  email.ts          # Resend helper — sendOrderEmail()
hooks/              # React hooks (e.g. useRealtimeRequests)
types/
  database.ts       # Full Supabase DB types (Row, Insert, Update for all tables)
supabase/
  migrations/       # SQL migrations
middleware.ts       # Redirects unauthenticated users away from admin routes
```

## Key Architecture Decisions

- **No login for kitchen staff** — identified by QR token in URL (`/kitchen/[token]`). Token validated server-side via `kitchens.qr_token` column.
- **Admin auth** — Supabase email/password. Middleware protects `/dashboard`, `/orders`, `/products`, `/suppliers`.
- **RLS** — all tables have row-level security. Admins only see their own kitchen's data via `users.kitchen_id`.
- **Realtime** — used ONLY for the pending requests list on `/dashboard`.
- **Email format** — plain text, via Resend. See `lib/email.ts`.

## Database Tables

`kitchens` → `users` (admin, kitchen_id FK) → `suppliers`, `products`
`products` ↔ `suppliers` via `product_suppliers` (many-to-many)
`order_requests` — kitchen staff submissions, status: pending | ordered
`purchase_orders` + `purchase_order_items` — finalized admin orders, status: draft | sent

## Dev Rules

- Mobile-first, large touch targets, minimal typing
- No analytics, no dashboards, no inventory management in MVP
- Server Actions for mutations where appropriate
- No Redux, no GraphQL, no microservices
- Loading states and error handling on all forms
- TypeScript strict — no `any`

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only)
- `RESEND_API_KEY` + `EMAIL_FROM`
- `STRIPE_SECRET_KEY` + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` + `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_APP_URL`

## Current Status

Skeleton complete. All routes stubbed. Next steps:
1. Suppliers CRUD (create, list, edit, delete)
2. Products CRUD + assign suppliers
3. Kitchen request form (search products, quantity stepper, submit)
4. Dashboard: realtime pending requests list
5. Create purchase order flow (group requests → draft order → send email)
6. Order history page
