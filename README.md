# Books By Kilo

The existing Books By Kilo storefront, migrated to Next.js 15 App Router and React 19 in a pnpm + Turborepo workspace. Its page markup, custom styling, catalogue, responsive layouts, and local shopper flows are retained.

## Run

Requires Node.js 22+ and pnpm 11.25.0.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. To configure checkout, copy `apps/web/.env.example` to `apps/web/.env.local` and set the desired mode.

```sh
pnpm build
pnpm start
pnpm typecheck
pnpm test
pnpm test:e2e
```

The browser tests use Chromium; if it is not installed, run `pnpm --filter @bbk/web exec playwright install chromium`. They start a local development server automatically when none is running.

## Design reference

See [Books By Kilo Design System](DESIGN_SYSTEM.md) for the current visual foundations, component contracts, responsive patterns, accessibility follow-ups, and implementation guidance.

See [Architecture Delivery Checklist](ARCHITECTURE_CHECKLIST.md) for what is done, partial, and pending against the 9 October 2026 architecture brief.

## Workspace

- `apps/web`: the only running app. Strict TypeScript, Next.js routes and server-loaded catalogue data, React client components for interactive screens.
- `packages/shared`: Zod schemas and TypeScript types for books, carts, users, forms, orders, and payment inputs. This package can also be consumed by a future backend.
- `apps/web/src/styles/storefront.css`: the active storefront stylesheet, compiled through Tailwind v4 utilities with its palette supplied by `@theme` in `src/app/globals.css`; Preflight is deliberately omitted to preserve the existing design.
- `apps/web/src/components/ui`: editable shadcn/ui source components. All storefront buttons, inputs, labels, textareas, and native selects use these components with preserved classes and native semantics. Button uses Radix Slot and CVA; its `storefront` variant keeps the existing dimensions and appearance.
- `apps/web/src/features/catalogue`: the live TanStack Query catalogue cache shared by the home, catalogue, category, collection, language, product, search, and wishlist views. Server data seeds the cache immediately; background refreshes use `/api/catalogue` and retain existing data on failure.
- `apps/web/src/stores/storefront-store.ts`: Zustand owns the live cart, wishlist, local profile, orders, drawer, and toast state. Every app provider creates its own store for SSR isolation; the context only scopes that instance and contains no shopper state.

React Router and Vite are no longer used to run the app. The small `src/lib/navigation.tsx` adapter maps existing component navigation to Next.js so the markup and URL behavior stay consistent. Vite's React plugin is used only by Vitest.

## Existing behavior and integration boundaries

The catalogue remains local JSON. Storefront routes read and normalize it on the server, then pass data into the existing interactive views. The Zustand cart, wishlist, profile, and orders retain their `bbk_*` localStorage keys. Existing data is restored after hydration; empty baskets stay empty after reload.

Login, registration, contact, and order history retain the prototype's local behavior. They are not backed by an authentication service, email service, or database. Form state and validation use React Hook Form and shared Zod schemas. A live backend is still required for real accounts, fulfilled orders, messages, and cross-device persistence.

Checkout uses Server Actions. With `CHECKOUT_MODE=demo`, online checkout remains a simulation, explicitly saved as "Demo — no payment collected". Unconfigured development also defaults to demo. Production never silently defaults to demo; without configured live credentials, online checkout reports that it is unavailable and retains the cart. Cash on Delivery retains its existing local order flow.

For Razorpay, the client loads Checkout only when needed. Server Actions compute the payable amount from the catalogue, create a provider order, bind it to a signed expiring token, validate the returned HMAC signature, and check the captured payment amount/currency with Razorpay. Secrets stay on the server. Real payments were not exercised during migration. Before accepting money, connect durable order storage, an authenticated customer/session, idempotent fulfillment, and provider webhooks; the current local order history is not an operational order system.

## Verification

Vitest + React Testing Library cover Zustand store isolation, persistence, empty-cart reloads, independent recovery of storage keys, shared query caching/refetches, refresh failures, payment signatures, token expiry, server pricing, and captured-payment verification. Playwright checks desktop/mobile browsing, filters, search, registration, checkout, order persistence, and page errors.

Visual snapshots were captured from the original Vite app and compared against the Next.js app for product and catalogue screens at desktop/mobile sizes. Normal runs compare against these saved snapshots. To refresh from a running original app, set `LEGACY_BASE_URL` to its URL.

The canonical maintained source is `apps/web/src`. Unused migration scaffolding and unmounted admin/POS, table, and chart helpers have been removed. No admin/POS screens are currently implemented. Recovery copies from cleanup are stored outside the repository in `/tmp/bbk-cleanup-20261021/`; the initial migration snapshot is in `/tmp/bbk-migration/`. Temporary recovery copies are not permanent backups.
