# GearUp Frontend

**"Rent Sports & Outdoor Gear Instantly"** — Next.js frontend for the GearUp rental marketplace
(Assignment 5). Consumes the live API at
[gearup-backend-app.vercel.app](https://gearup-backend-app.vercel.app)
([source](https://github.com/Sakebul-islam/gearup-backend)).

| | |
|---|---|
| **Live Frontend** | https://assignment-gearup-frontend.vercel.app |
| **Live Backend API** | https://gearup-backend-app.vercel.app |
| **API Integration Map** | [`API_INTEGRATION.md`](./API_INTEGRATION.md) |

## Admin Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@gearup.com` | `admin123` |
| Provider (seeded) | `provider@gearup.com` | `provider123` |
| Customer (seeded) | `customer@gearup.com` | `customer123` |

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui (Radix primitives, `maia` preset, 3px global border radius) |
| Icons | `@hugeicons/react` |
| Data fetching / mutations | Server Components (`fetch`) + Server Actions (`useActionState`), no client data-fetching library needed |
| Auth | JWT access token in an httpOnly cookie, set by a Server Action; route protection via `proxy.ts` (Next.js 16's rename of `middleware.ts`) |
| Validation | Hand-written, dependency-free (`lib/validation.ts`) — mirrors the backend's own validator rule-for-rule; no zod |
| Payments | Real Stripe Checkout (test mode), via the backend's `/api/payments/*` endpoints |
| Testing | Vitest + React Testing Library |

## Getting Started

```bash
npm install
cp .env.example .env.local   # already points at the live backend by default
npm run dev
```

Open http://localhost:3000. To run against a local backend instead, edit `BACKEND_API_URL` in
`.env.local` to `http://localhost:5000` and make sure `Assignment-4/backend` is running
(`npm run dev` there).

```bash
npm run typecheck   # tsc --noEmit
npm run lint         # eslint
npm run test          # vitest run
npm run build        # production build
```

## Project Structure

```
frontend/
├── proxy.ts                 # route protection + role-based redirects (Next 16's middleware.ts)
├── lib/
│   ├── types.ts               # types mirroring the backend's Prisma models + API envelope
│   ├── api.ts                  # server-only fetch client (cookie-forwarding, never throws)
│   ├── session.ts             # getCurrentUser() / getAccessToken()
│   ├── validation.ts          # dependency-free form validation (mirrors backend rules)
│   ├── actions/session.ts    # logoutAction
│   └── hooks/use-action-toast.ts
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   └── shared/                # Navbar, DashboardSidebar, status badges, pagination
└── app/
    ├── (public)/               # /, /gear, /gear/[id], /payment-success, /payment-cancel
    ├── auth/                    # /auth/login, /auth/register
    └── dashboard/
        ├── customer/           # order history, payments, reviews
        ├── provider/            # gear inventory CRUD, incoming orders
        └── admin/                # user/gear/rental moderation
```

Each feature folder follows `page.tsx` (Server Component, data fetching) → `_components/`
(presentational + client interactivity) → `_actions/` (`"use server"` mutations), the same
`route → validate → mutate → revalidate` shape the backend itself uses.

## Notes

- All backend calls happen server-side (Server Components/Actions) — the browser never calls the
  backend directly, which is also why the backend's CORS config never needed to change.
- The provider gear inventory list (`/dashboard/provider/gear`) works around a backend gap (no
  `GET /api/provider/gear` list endpoint yet) by deriving the list from incoming orders — see
  `API_INTEGRATION.md` for details. Gear that has never been ordered won't appear there yet.
- Border radius is a single design token (`--radius: 0.1875rem` in `app/globals.css`) — every
  shadcn component derives its rounding from it.

## Deployment (Vercel)

- **Root directory**: `frontend`
- **Environment variable**: `BACKEND_API_URL` = the deployed backend URL
- **Build command**: default (`next build`)
