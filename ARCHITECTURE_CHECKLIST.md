# Books By Kilo — Architecture Delivery Checklist

**Reviewed: 21 October 2026**
**Requirement source:** “Books by Kilo — Frontend Architecture & Design Patterns”, dated 9 October 2026, supplied in this chat.
**Scope:** Current files in this repository, compared with that brief. This is a status document, not an instruction to implement the remaining work.

## Current position

The Next.js storefront migration and shared UI foundation are implemented. **The complete architecture described in the brief is not yet delivered.** The app still uses a local catalogue, local shopper accounts/orders, and a browser-persisted basket. There are no admin/POS screens or backend session protections.

The earlier stack adoption preserved the existing design and prototype functionality. Several of those preserved behaviors differ from the architecture brief and need further implementation, even though the relevant libraries are already in use.

### How to read this checklist

- **[x] Done:** the scoped item exists and is connected in the current app.
- **[ ] Partial:** part exists, but the complete requirement is not met. Remaining work is stated alongside it.
- **[ ] Pending:** not implemented in the current app.
- **[ ] Decision:** product/backend/design input is needed before final implementation.

Unchecked partial items remain open. “Done” does not imply that the entire feature is production-ready. Backend capabilities outside this repository have not been verified.

## 1. Stack and workspace

- [x] **Done — Next.js 15 App Router + React 19.** The application runs on Next.js 15.5.28 and React 19.2.0.
- [x] **Done — One active app at `apps/web`.** No separate admin application has been created.
- [x] **Done — pnpm + Turborepo workspace.** Root scripts coordinate development, builds, type checking, and tests.
- [x] **Done — Strict TypeScript.** The app and shared package have strict checking enabled.
- [x] **Done — `packages/shared` exists.** Contains Zod schemas and TypeScript contracts for books, cart items, users, forms, orders, and payment inputs.
- [ ] **Partial — Schemas shared with the backend.** The frontend consumes the package; actual backend consumption and contract agreement remain unverified.
- [x] **Done — Tailwind CSS v4 is active.** The storefront stylesheet compiles through Tailwind utilities.
- [ ] **Partial — All design foundations in `@theme`.** Colours and font families are tokenized. Spacing, type sizes, radii, and breakpoints are still largely component-defined; `!important` rules remain.
- [x] **Done — Local shadcn/ui components are connected.** Shared Button, Input, Label, Textarea, and NativeSelect primitives drive existing storefront controls. Their adapted storefront styling preserves the current appearance.
- [ ] **Partial — React Server Components + Server Actions for storefront data.** Server route files load initial catalogue data; payment actions exist. Backend-driven reads and basket/account/order mutations are not complete.
- [ ] **Partial — TanStack Query in the required area.** Query actively manages the storefront catalogue cache. The brief specifies Query for admin/POS; those screens and hooks are not implemented.
- [ ] **Partial — React Hook Form + shared Zod on all forms.** Login, registration, contact, and checkout use the shared form adapter. Bulk purchase and Surprise Stack still have custom/local form state and validation patterns.
- [ ] **Pending — TanStack Table in actual admin grids.** No mounted grids exist. The unused starter component and dependency were removed during cleanup.
- [ ] **Pending — Recharts in actual reporting screens.** No mounted reporting screens exist. The unused starter component and dependency were removed during cleanup.
- [ ] **Partial — Zustand for POS cart.** Zustand actively owns storefront shopper/UI state. There is no POS cart implementation or counter screen; the unused POS starter was removed.
- [ ] **Partial — Razorpay Checkout + verification.** Client Checkout and Next.js server verification exist, but the Express API/webhook-owned order lifecycle is not implemented here.
- [x] **Done — Vitest + React Testing Library are configured and used.** Current tests cover store behavior, catalogue queries, and payment helpers/actions.
- [x] **Done — Playwright desktop/mobile checks exist.** Cover the implemented storefront and saved product/catalogue visual comparisons.

**Evidence:** [root scripts](package.json), [app dependencies](apps/web/package.json), [TypeScript configuration](apps/web/tsconfig.json), [shared contracts](packages/shared/src/index.ts), [theme](apps/web/src/app/globals.css), [UI sources](apps/web/src/components/ui/).

## 2. Route structure and feature organization

- [ ] **Pending — `(shop)` and `(admin)` route groups with separate layouts.** Current storefront routes live directly under `app/`; there is no authenticated admin group.
- [x] **Done — Thin route files for existing pages.** Route entries generally load data and delegate rendering to a view.
- [ ] **Partial — Feature-based organization.** Catalogue and checkout helpers exist in `features/`, but most business UI remains in `views/` and `components/`.
- [ ] **Pending — Business UI in feature folders.** Move catalogue cards/filters, basket UI, auth, account, and order compositions behind their feature boundaries.
- [ ] **Pending — Standard `features/*/api.ts` server access layer.** Current catalogue loading is in `lib/catalogue.ts`; the requested typed feature API boundary is absent.
- [ ] **Partial — Feature Server Actions.** Checkout payment actions exist; basket, login, account, and order mutations need the requested server boundaries.
- [ ] **Pending — Admin/POS `features/*/hooks.ts`.** No admin/POS consumers exist.
- [ ] **Pending — Feature `index.ts` public exports and enforced cross-feature boundaries.** Not established as a repository-wide convention.
- [ ] **Partial — Generic UI separated from business UI.** `components/ui` contains generic primitives, but Header, Footer, and CartDrawer are not organized under the requested `components/layout` directory.
- [ ] **Pending — Consistent kebab-case filenames.** Many views and components still use PascalCase filenames.
- [ ] **Partial — One component per file and adjacent tests/stories.** Some tests are colocated; the convention is not applied throughout, and component stories are absent.

**Evidence:** [app routes](apps/web/src/app/), [views](apps/web/src/views/), [features](apps/web/src/features/), [components](apps/web/src/components/).

## 3. Catalogue, backend data ownership, and book URLs

- [ ] **Pending — Express API owns prices, MRP, discounts, stock, shipping, and order totals.** Current values come from local catalogue data and frontend normalization/calculation. Backend integration is not present in this workspace.
- [ ] **Pending — All shop reads use the Next.js server-to-Express boundary.** No Express integration exists yet. Browser catalogue refreshes currently use the same-origin `/api/catalogue` endpoint, backed by local data.
- [ ] **Pending — Admin/POS reads use browser-side Query hooks against the authenticated API.** Admin/POS does not exist yet.
- [ ] **Pending — Mock data isolated entirely behind `features/*/api.ts`.** Current client-imported helpers also import the local catalogue.
- [ ] **Pending — Remove catalogue data from client JavaScript.** `src/data/books.json` contains **2,997 records / 1,908,966 bytes** at review time and is imported through helpers used by client code. This is the source-file size, not a measured compressed JS payload.
- [ ] **Pending — Fetch only the data required by each route.** Several routes currently load and pass the full normalized catalogue to their interactive views.
- [ ] **Partial — Single dynamic book-detail implementation.** `/product/[id]` exists, but the required canonical pattern is `/books/[slug]`.
- [ ] **Pending — Server-side `getBook(slug)` request.** Current product selection happens in a client view using the full book list.
- [ ] **Pending — Backend response supplies every book detail and related-book result.** Related books and other derived values are currently selected/calculated in frontend code.
- [ ] **Pending — Unknown book slug calls Next.js `notFound()`.** A generic not-found page exists; missing-product handling does not meet the requested backend-driven slug flow.
- [ ] **Pending — Backend-reported renamed slug redirects to its new URL.** No rename/redirect contract is connected.
- [ ] **Pending — Preserve public `/books/<slug>` URLs.** Implement canonical routes and a compatibility/redirect strategy for existing `/product/<id>` links.
- [ ] **Pending — No price/stock/shipping business logic in UI components.** Some helpers are extracted, but filtering, related-book selection, Surprise Stack logic, and local order/total behavior remain frontend-owned.

**Evidence:** [local catalogue](apps/web/src/data/books.json), [normalization](apps/web/src/data/books.ts), [server loader](apps/web/src/lib/catalogue.ts), [catalogue endpoint](apps/web/src/app/api/catalogue/route.ts), [Query hook](apps/web/src/features/catalogue/queries.ts), [product route](apps/web/src/app/product/[id]/page.tsx), [product view](apps/web/src/views/ProductPage.tsx).

## 4. State ownership and mutation boundaries

| State | Required home | Current home | Status |
| --- | --- | --- | --- |
| Storefront catalogue | Server components through feature API functions | Initial server loader plus client Query cache; local JSON | Partial |
| Admin/POS server data | TanStack Query hooks | No admin/POS screens | Pending |
| Customer basket | Server-side basket via Server Actions; browser holds basket-id cookie only | Zustand plus `bbk_cart` localStorage containing book objects and prices | Pending |
| Filters/search/sort | URL search parameters | Mostly URL parameters through the Next.js navigation adapter | Partial |
| Pagination | URL search parameters | Local `useState` for load-more/page | Pending |
| Drawer/accordion state | Component-local `useState` | Mixed local state and app-wide Zustand, including the cart drawer and toast | Partial |
| POS scanned cart | Zustand | No POS flow | Pending |
| Session | Backend-issued httpOnly cookie, read on server | Local profile object in Zustand/localStorage | Pending |

- [x] **Done — No custom app-wide context holding catalogue/server data.** The React context only scopes a per-provider Zustand instance; Query owns its own catalogue cache.
- [x] **Done — Direct persistence and fetch logic is extracted from the current view components.** Persistence lives in the store and requests in feature/server helpers. This extraction alone does not satisfy the requested server-side ownership.
- [ ] **Pending — Basket ID cookie and server basket endpoints/actions.** Add, quantity change, remove, clear, and merge-on-login need backend contracts.
- [ ] **Pending — Remove stored book objects/prices from localStorage.** Introduce migration behavior for existing `bbk_cart` data without silently trusting stale prices.
- [ ] **Pending — Login and order creation through Server Actions/backend.** They currently update local shopper state.
- [ ] **Pending — Server reconciliation for price changes and out-of-stock items.** Customer confirmation and recovery states must be designed and implemented.

**Evidence:** [Zustand store](apps/web/src/stores/storefront-store.ts), [provider adapter](apps/web/src/context/AppContext.tsx), [navigation adapter](apps/web/src/lib/navigation.tsx), [catalogue view](apps/web/src/views/CataloguePage.tsx), [search view](apps/web/src/views/SearchPage.tsx).

## 5. Authentication, account, and admin screens

### Authentication and account

- [ ] **Pending — WhatsApp OTP customer login.** Existing login uses email/password-shaped inputs and creates a local profile; it does not authenticate credentials.
- [ ] **Pending — Backend-issued httpOnly session cookie.** No production session contract is connected.
- [ ] **Pending — Middleware protects admin and account routes.** No middleware or role enforcement exists in the app.
- [ ] **Pending — Roles: `admin`, `pos_operator`, `vendor`, `franchise`.** Need backend authorization as well as frontend route protection.
- [ ] **Partial — Order list.** Current `/orders` and `/my-orders` display local prototype orders, not authenticated backend account data.
- [ ] **Pending — Order detail screen and backend lookup.**
- [ ] **Pending — Saved address list/create/edit/delete screens and API.**
- [ ] **Pending — Customer subscriptions screens and API.**
- [ ] **Pending — Consolidated protected `account/` section.**

### Admin/POS delivery checklist

No items below currently have mounted application screens or protected working flows.

- [ ] **Pending — Admin layout/navigation and authenticated entry.**
- [ ] **Pending — POS screen, scanning/search, Zustand cart, and sale completion.**
- [ ] **Pending — Dashboard and backend metrics.**
- [ ] **Pending — Orders grid and order management.**
- [ ] **Pending — Inventory grid, stock updates, and validation.**
- [ ] **Pending — Vendor management.**
- [ ] **Pending — Franchise management.**
- [ ] **Pending — Subscription management.**
- [ ] **Pending — Mystery-box management.**
- [ ] **Pending — Reports/charts and their API contracts.**
- [ ] **Pending — Table filtering/pagination/sorting, permissions, loading/error/empty states for the relevant admin screens.**

**Evidence:** [login](apps/web/src/views/LoginPage.tsx), [local orders](apps/web/src/views/MyOrdersPage.tsx), [current routes](apps/web/src/app/). Removed starter helpers should not be counted as delivered admin features.

## 6. Payments and checkout lifecycle

- [x] **Done — Payment-order creation Server Action exists.** Calculates the payment amount on the Next.js server from the current local catalogue.
- [x] **Done — Client opens Razorpay Checkout using the returned `order_id`.** SDK loading is deferred until needed.
- [x] **Done — Next.js signature and captured-payment checks exist.** Includes HMAC verification, an expiring signed order token, and amount/currency/status checks.
- [ ] **Pending — Express API is authoritative for payment-order creation and payable totals.** Current implementation talks to Razorpay from Next.js and uses local catalogue pricing.
- [ ] **Pending — Backend verifies signatures and handles the Razorpay webhook.** No webhook route or API integration is implemented here.
- [ ] **Pending — Durable, idempotent order/payment processing.** Need persistence, duplicate-event handling, reconciliation, and fulfillment boundaries.
- [ ] **Pending — UI reads paid status only from the backend-owned order lifecycle.** Current client checkout constructs local order/payment status; this differs from the brief even when a server verification call succeeds.
- [ ] **Partial — Cancel/failure handling.** SDK cancellation/failure and verification errors notify the shopper and retain the cart. Dedicated pending, failed, cancelled, and retry screens are missing.
- [ ] **Pending — Pending-payment screen and status polling/reconciliation.**
- [ ] **Pending — Payment failure screen with safe retry.**
- [ ] **Pending — Cancelled-payment recovery screen.**
- [ ] **Pending — Real-provider integration verification.** Existing automated tests use mocked provider responses; no live transaction/webhook lifecycle was verified in this work.

**Evidence:** [payment actions](apps/web/src/features/checkout/actions.ts), [client payment integration](apps/web/src/features/checkout/payment.ts), [checkout view](apps/web/src/views/CheckoutPage.tsx), [payment tests](apps/web/src/features/checkout/actions.test.ts).

## 7. Server rendering, SEO, and route states

- [ ] **Partial — Server components by default, client leaves only.** Route entry files are server components, but whole view files still use `"use client"`. Split them into server compositions and interactive leaves.
- [x] **Done — Root Next.js metadata exists.** Supplies a general title and description.
- [ ] **Pending — Page-specific `generateMetadata`.** Most titles are still set with `document.title` in client effects.
- [ ] **Pending — Product title/description/share preview from the same backend book response.**
- [ ] **Pending — Product JSON-LD on book pages.**
- [ ] **Pending — `next/image` adoption.** Current view/component imagery uses native `<img>` elements.
- [ ] **Partial — Sitemap and robots support.** Static `public/sitemap.xml` and `public/robots.txt` exist; requested `app/sitemap.ts` and `app/robots.ts` are absent.
- [ ] **Pending — Sitemap slugs sourced from the backend.**
- [ ] **Pending — Remove `document.title` and finish the render-time browser-access audit.** Browser access inside effects/event handlers is a separate concern; the brief's render-time restriction needs explicit review.
- [x] **Done — Generic Next.js not-found route exists.**
- [ ] **Pending — Appropriate `loading.tsx` and `error.tsx` boundaries.** No route-specific implementations were found.
- [ ] **Partial — Empty states.** Cart, wishlist, search, and orders have prototype empty states. Every new backend/admin route still needs its own states.
- [ ] **Pending — Backend-driven out-of-stock and price-changed states.**
- [ ] **Partial — Route code splitting.** Next.js produces route chunks, but the local catalogue/client import problem remains; this is not equivalent to the requested lightweight data architecture.

**Evidence:** [root layout](apps/web/src/app/layout.tsx), [not-found entry](apps/web/src/app/not-found.tsx), [static sitemap](apps/web/public/sitemap.xml), [static robots](apps/web/public/robots.txt), [view implementations](apps/web/src/views/).

## 8. Design rules, accessibility, and tooling

- [x] **Done — Current design-system document created.** Records implemented tokens, component contracts, responsive patterns, and known gaps.
- [x] **Done — Shared controls preserve the established storefront styling.** Existing controls use the local UI primitives.
- [ ] **Partial — Tokens-only design rule.** Palette/font tokens are connected, but spacing/type-scale/radius/breakpoint tokens need consolidation. Existing `!important`, component-specific breakpoints, and literal values remain.
- [ ] **Partial — Labelled controls, focus styling, and book alt text.** These patterns exist, but complete accessibility verification is still needed.
- [ ] **Pending — Keyboard-operable product-card navigation.** The current clickable card container does not provide equivalent keyboard link behavior.
- [ ] **Pending — Cart drawer keyboard/focus behavior.** Verify or add modal semantics, focus trapping/restoration, and Escape dismissal.
- [ ] **Pending — Comprehensive keyboard menu/navigation checks.** Existing browser tests are not a full keyboard accessibility audit.
- [ ] **Pending — Contact configuration.** WhatsApp numbers, phone numbers, and email addresses remain hardcoded in views/content instead of a centralized config.
- [ ] **Pending — ESLint configuration and scripts.**
- [ ] **Pending — Prettier configuration and scripts.**
- [ ] **Pending — CI runs lint, formatting, types, build, and relevant tests.** No repository CI workflow was found.
- [ ] **Pending — ESLint import-boundary enforcement.** Need rules for generic UI and cross-feature public exports.
- [x] **Done — No explicit `any` declarations found in the current shared contracts.** Keep enforcing this as shared types evolve.
- [ ] **Pending — Component stories colocated with components.**
- [ ] **Partial — Automated coverage.** Current checks exercise the implemented storefront; OTP, backend basket/auth, roles, webhooks, admin/POS, and unavailable screens cannot yet have complete feature coverage.

**Evidence:** [design system](DESIGN_SYSTEM.md), [UI components](apps/web/src/components/ui/), [cart drawer](apps/web/src/components/CartDrawer.tsx), [book card](apps/web/src/components/BookCard.tsx), [unit tests](apps/web/src/stores/storefront-store.test.ts), [browser tests](apps/web/tests/storefront.spec.ts), [visual tests](apps/web/tests/visual-parity.spec.ts).

## 9. Decisions from the brief that are still open

These need an explicit product/SEO/backend decision; current aliases are implementation facts, not confirmation of intended permanent behavior.

- [ ] **Decision — `/books`, `/shop`, `/catalogue`.** They currently render the same catalogue view. Choose the canonical URL and redirect/alias policy.
- [ ] **Decision — `/orders` vs `/my-orders`.** They currently render the same local order list. Decide the final protected account URL.
- [ ] **Decision — `/surprise-stack` vs `/category/surprise-stack`.** Both currently render Surprise Stack. Choose the canonical URL.
- [ ] **Decision — `/collection/new-arrivals` vs `/collection/new-books`.** Current UI/data logic treats “new arrivals” and “brand-new condition” separately. Confirm whether that distinction is required before merging routes/content.
- [ ] **Decision — Migration handoff/ownership.** The POC has already been ported to Next.js/Tailwind. Agree who owns the remaining server-first refactor, backend contracts, and deployment integration.
- [ ] **Decision — Figma reference.** No Figma file/link was supplied for this review; confirm the approved design reference if one exists. The implemented app and `DESIGN_SYSTEM.md` are currently the available references.
- [ ] **Decision — Backend/API availability and contracts.** Confirm endpoints, auth/OTP, role rules, basket semantics, stock/pricing, slug redirects, order states, subscriptions, and webhook ownership.

## 10. Recommended implementation order

1. **Agree contracts and canonical URLs.** Resolve backend ownership, book slugs, route aliases, roles, and payment state definitions.
2. **Create the feature server API boundary.** Put typed mocks behind `features/*/api.ts`, then connect the backend without requiring view-level data rewrites.
3. **Refactor catalogue routes and SEO.** Fetch per route/book, reduce client boundaries, remove catalogue bundle imports, add canonical slug handling, metadata, JSON-LD, sitemap/robots, and image handling.
4. **Implement real sessions and server baskets.** WhatsApp OTP, httpOnly cookies, protected account/admin boundaries, server mutations, and migration away from local price-bearing state.
5. **Complete orders/payments.** Backend persistence, signature/webhook handling, idempotency, status reconciliation, and payment recovery screens.
6. **Build account and admin/POS screens.** Add Query hooks, tables/charts, and POS-specific Zustand state when actual consumers exist.
7. **Enforce conventions and complete verification.** Lint/format/import boundaries in CI, token consolidation, route states, accessibility, and expanded backend/role/payment test coverage.

## Review and verification note

This checklist is based on source inspection and the verification results recorded during the preceding cleanup. At that point the production build, strict type checks, 10 unit tests, and 12 functional desktop/mobile browser checks passed. Two visual checks passed on retry after a temporary externally hosted cover-image failure.

No application code or behavior was changed to produce this checklist. Tests were not rerun solely for this documentation change. Library availability is deliberately distinguished from completion of the architecture and production flows described in the supplied brief.
