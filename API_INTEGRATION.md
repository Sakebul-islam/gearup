# API Integration Map

Every backend endpoint consumed by this frontend, and exactly where. All backend calls happen
server-side only (Server Components and Server Actions via `lib/api.ts`'s `apiFetch`) — the
browser never talks to the backend directly, so the backend's CORS config never needed to change
for this frontend to work.

Backend: [`Assignment-4/backend`](../backend) (Express + Prisma + Stripe). Base URL configured via
`BACKEND_API_URL` in `.env.local`.

## Auth

| Endpoint | Frontend usage |
|---|---|
| `POST /api/auth/register` | `app/auth/_actions/auth-actions.ts` → `registerAction`, called from `app/auth/_components/register-form.tsx` (`/auth/register`) |
| `POST /api/auth/login` | `app/auth/_actions/auth-actions.ts` → `loginAction`, called from `app/auth/_components/login-form.tsx` (`/auth/login`); also called internally by `registerAction` to auto-login after registration |
| `GET /api/auth/me` | `lib/session.ts` → `getCurrentUser()`, called from every layout (`app/(public)/layout.tsx`, `app/auth/layout.tsx`, `app/dashboard/layout.tsx`) to resolve the current user for the Navbar/Sidebar and to re-verify auth server-side (the real authorization boundary — `proxy.ts` only does an unverified decode for UX routing) |

## Categories & Gear (public)

| Endpoint | Frontend usage |
|---|---|
| `GET /api/categories` | `app/(public)/gear/_components/gear-filters.tsx` (category filter options); `app/dashboard/provider/gear/_components/gear-form.tsx` (create/edit gear category select) |
| `GET /api/gear` | `app/(public)/_components/featured-gear.tsx` (`/`, `limit=6&sortBy=createdAt`); `app/(public)/gear/_components/gear-grid.tsx` (`/gear`, full search/filter/sort/pagination) |
| `GET /api/gear/:id` | `app/(public)/gear/[id]/page.tsx` (`/gear/[id]`, details + reviews + averageRating); `app/dashboard/provider/gear/[id]/edit/page.tsx` (reads the gear item to pre-fill the edit form — no dedicated provider "get one" endpoint exists, this public one works fine for an owner reading their own item) |

## Rentals (customer)

| Endpoint | Frontend usage |
|---|---|
| `POST /api/rentals` | `app/(public)/gear/_actions/rentals.ts` → `createRentalAction`, called from the "Rent Now" form on `/gear/[id]` |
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
| `POST /api/provider/gear` | `app/dashboard/provider/_actions/gear.ts` → `createGearAction`, called from `/dashboard/provider/gear/new` |
| `PUT /api/provider/gear/:id` | `app/dashboard/provider/_actions/gear.ts` → `updateGearAction`, called from `/dashboard/provider/gear/[id]/edit` |
| `DELETE /api/provider/gear/:id` | `app/dashboard/provider/_actions/gear.ts` → `deleteGearAction`, called from the delete confirmation dialog on the gear list and edit page |
| `GET /api/provider/orders` | `app/dashboard/provider/_components/overview-content.tsx` (`/dashboard/provider`, stats); `app/dashboard/provider/orders/_components/orders-table.tsx` (`/dashboard/provider/orders`); `app/dashboard/provider/_lib/gear.ts` — **also used as a workaround to build the provider's own gear inventory list** (see note below) |
| `PATCH /api/provider/orders/:id` | `app/dashboard/provider/_actions/orders.ts` → `updateOrderStatusAction`, called from the status-transition buttons on `/dashboard/provider/orders` |

> **Known gap, by design, not a bug**: the backend does not currently expose `GET /api/provider/gear`
> (list a provider's own gear). `/dashboard/provider/gear` works around this by deriving a
> de-duplicated gear list from `GET /api/provider/orders`' `items[].gearItem` — gear that has never
> been ordered won't appear in that list yet, even though creating/editing/deleting it works fine
> via the real endpoints above. Adding the missing endpoint requires a backend change, which was
> intentionally not made without separate explicit approval (see project notes) — this is the
> documented, temporary workaround referenced in `app/dashboard/provider/_lib/gear.ts`.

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
