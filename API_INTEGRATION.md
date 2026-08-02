# API Integration Map

Every backend endpoint consumed by this frontend, and exactly where. All backend calls happen
server-side only (Server Components and Server Actions via `lib/api.ts`'s `apiFetch`) — the
browser never talks to the backend directly, so the backend's CORS config never needed to change
for this frontend to work.

Backend: [`gearup-backend`](https://github.com/Sakebul-islam/gearup-backend) (Express + Prisma +
Stripe), live at `https://gearup-backend-app.vercel.app`. Base URL configured via `BACKEND_API_URL`
in `.env.local`.

## Auth

| Endpoint | Frontend usage |
|---|---|
| `POST /api/auth/register` | `app/auth/_actions/auth-actions.ts` → `registerAction`, called from `app/auth/_components/register-form.tsx` (`/auth/register`) |
| `POST /api/auth/login` | `app/auth/_actions/auth-actions.ts` → `loginAction`, called from `app/auth/_components/login-form.tsx` (`/auth/login`); also called internally by `registerAction` to auto-login after registration |
| `GET /api/auth/me` | `lib/session.ts` → `getCurrentUser()`, called from every layout (`app/(public)/layout.tsx`, `app/auth/layout.tsx`, `app/dashboard/layout.tsx`) to resolve the current user for the Navbar/Sidebar and to re-verify auth server-side (the real authorization boundary — `proxy.ts` only does an unverified decode for UX routing) |

## Categories & Gear (public)

| Endpoint | Frontend usage |
|---|---|
| `GET /api/categories` | `app/(public)/gear/_components/gear-filters.tsx` (category filter options); `app/(public)/_components/hero-showcase.tsx` (home page category list); `app/dashboard/provider/gear/_components/gear-form.tsx` (create/edit gear category select) |
| `GET /api/gear` | `app/(public)/_components/featured-gear.tsx` (`/`, `limit=6&sortBy=createdAt`); `app/(public)/gear/_components/gear-grid.tsx` (`/gear`, full search/filter/sort/pagination — `searchTerm`, `categoryId`, `providerId`, `brand`, `minPrice`, `maxPrice`, `availability`); `app/(public)/gear/_components/gear-filters.tsx` (also fetches a page of gear to derive the live Brand/Provider dropdown options — see note below) |
| `GET /api/gear/:id` | `app/(public)/gear/[id]/page.tsx` (`/gear/[id]`, details + `images` gallery + reviews + `averageRating` + `bookedRanges`); `app/dashboard/provider/gear/[id]/edit/page.tsx` (reads the gear item to pre-fill the edit form — no dedicated provider "get one" endpoint exists, this public one works fine for an owner reading their own item) |

> **`providerId` filter and derived dropdowns**: the backend has no "distinct brands" or "distinct
> providers" endpoint, so both dropdowns on `/gear` are derived live from a `GET /api/gear?limit=100`
> call (`gear-filters.tsx`) rather than hardcoded — a newly-listed brand or provider shows up as soon
> as it exists within that page. Selecting either one then filters via the real `brand`/`providerId`
> query params on the actual `GET /api/gear` request.

## Rentals (customer)

| Endpoint | Frontend usage |
|---|---|
| `POST /api/rentals` | `app/(public)/gear/_actions/rentals.ts` → `createRentalAction`, called from the "Rent Now" form on `/gear/[id]` (date range picker disables past dates and any date that would exceed remaining stock, using the `bookedRanges` returned by `GET /api/gear/:id`) |
| `GET /api/rentals` | `app/dashboard/customer/_components/overview-content.tsx` (`/dashboard/customer`, counts + recent orders); `app/dashboard/customer/orders/_components/orders-list.tsx` (`/dashboard/customer/orders`, paginated + status filter) |
| `GET /api/rentals/:id` | `app/dashboard/customer/orders/[id]/page.tsx` (`/dashboard/customer/orders/[id]`) |

## Payments (customer, real Stripe Checkout)

| Endpoint | Frontend usage |
|---|---|
| `POST /api/payments/create` | `app/dashboard/customer/_actions/payments.ts` → `createPaymentAction`, called from `/dashboard/customer/orders/[id]/pay` — redirects the browser to the returned Stripe Checkout `checkoutUrl` |
| `POST /api/payments/confirm` | `app/dashboard/customer/_actions/payments.ts` → `confirmPaymentAction`, called from `app/(public)/payment-success/page.tsx` (reads `?session_id=` appended by Stripe's redirect) |
| `GET /api/payments` | `app/dashboard/customer/payments/_components/payments-list.tsx` (`/dashboard/customer/payments`) |
| `GET /api/payments/:id` | not directly used by a dedicated page (payment details are shown inline via the order detail and payments list) |

Stripe redirect targets are the backend's already-deployed `STRIPE_SUCCESS_URL`/`STRIPE_CANCEL_URL`
(`/payment-success`, `/payment-cancel` — flat paths), so no backend/env change was needed to wire
this up: `app/(public)/payment-success/page.tsx` and `app/(public)/payment-cancel/page.tsx` sit at
exactly those paths.

## Reviews (customer)

| Endpoint | Frontend usage |
|---|---|
| `POST /api/reviews` | `app/dashboard/customer/_actions/reviews.ts` → `createReviewAction`, called from the review dialog on `/dashboard/customer/orders/[id]` (only actionable once the order is `RETURNED`) |

## Provider

| Endpoint | Frontend usage |
|---|---|
| `GET /api/provider/gear` | `app/dashboard/provider/_lib/gear.ts` → `getMyGear()`, called from `/dashboard/provider/gear` (inventory list, paginated) and `/dashboard/provider` (overview "Gear Listed" stat) |
| `POST /api/provider/gear` | `app/dashboard/provider/_actions/gear.ts` → `createGearAction`, called from `/dashboard/provider/gear/new` (supports `imageUrl` + a multi-line `images` gallery textarea, up to 8 URLs) |
| `PUT /api/provider/gear/:id` | `app/dashboard/provider/_actions/gear.ts` → `updateGearAction`, called from `/dashboard/provider/gear/[id]/edit` |
| `DELETE /api/provider/gear/:id` | `app/dashboard/provider/_actions/gear.ts` → `deleteGearAction`, called from the delete confirmation dialog on the gear list and edit page |
| `GET /api/provider/orders` | `app/dashboard/provider/_components/overview-content.tsx` (`/dashboard/provider`, stats); `app/dashboard/provider/orders/_components/orders-table.tsx` (`/dashboard/provider/orders`) |
| `PATCH /api/provider/orders/:id` | `app/dashboard/provider/_actions/orders.ts` → `updateOrderStatusAction`, called from the status-transition buttons on `/dashboard/provider/orders` (only the buttons valid for the order's current status are shown) |

## Admin

| Endpoint | Frontend usage |
|---|---|
| `GET /api/admin/users` | `app/dashboard/admin/_components/stat-card.tsx` (`/dashboard/admin`, counts); `app/dashboard/admin/users/_components/users-table.tsx` (`/dashboard/admin/users`, search/filter/pagination) |
| `PATCH /api/admin/users/:id` | `app/dashboard/admin/_actions/users.ts` → `updateUserStatusAction`, called from the Suspend/Activate button on `/dashboard/admin/users` |
| `GET /api/admin/gear` | `app/dashboard/admin/_components/stat-card.tsx` (`/dashboard/admin`, counts); `app/dashboard/admin/gear/_components/gear-table.tsx` (`/dashboard/admin/gear`, read-only) |
| `GET /api/admin/rentals` | `app/dashboard/admin/_components/stat-card.tsx` (`/dashboard/admin`, counts); `app/dashboard/admin/rentals/_components/rentals-table.tsx` (`/dashboard/admin/rentals`, read-only, status filter) |

## Error handling

Every backend call goes through `lib/api.ts`'s `apiFetch`, which never throws — it always resolves
to the backend's own `{success, data, meta?}` / `{success:false, message, errorDetails?}` envelope
(or a synthetic `NetworkError` envelope if the request itself fails). Server Actions return that
shape directly as `ActionState`, consumed by `useActionState` + `lib/hooks/use-action-toast.ts`
(toast) and `components/shared/form-field-error.tsx` (inline field errors from
`errorDetails.issues`) — so every validation error, duplicate-key error, 404, 403, and Stripe error
the backend can produce surfaces as structured, user-facing UI feedback, not a raw crash.
