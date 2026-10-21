# Books By Kilo — Design System

**Version 1.0 · 21 October 2026**

A working reference for the current Books By Kilo storefront: its visual foundations, reusable components, interaction patterns, and implementation rules.

This document describes the implemented app. Values labelled **guidance** are recommendations for future work, not claims that those standards are already implemented everywhere. It does not introduce a redesign or change application behavior.

## 1. Identity and principles

Books By Kilo presents affordable, pre-loved books through an expressive, cover-led shopping experience. Its identity combines a cinematic discovery layer with practical, information-rich commerce screens.

| Principle | What it means in this app |
| --- | --- |
| Let the books lead | Covers anchor shelves, product cards, category showcases, and product detail pages. |
| Make value easy to read | Sale price, crossed-out MRP, discount, and weight information explain the offer. |
| Use red with purpose | Primary actions, selected filters, promotional cues, and important feedback use the brand palette. |
| Balance drama with clarity | Dark navigation and banners introduce pages; white surfaces support browsing, forms, and checkout. |
| Keep discovery connected | Genre, collection, language, author, search, and recommendation paths lead into the same catalogue. |
| Preserve familiar behavior | Reuse the current controls, responsive patterns, and saved shopper state when extending the app. |

### Visual references

**Desktop catalogue:** dark shell and editorial banner, white filtering surface, dense cover-led product grid.

![Books By Kilo desktop catalogue](docs/design-system/catalogue-desktop.png)

**Mobile product detail:** compact navigation, vertically stacked cover and product information.

![Books By Kilo mobile product detail](docs/design-system/product-mobile.png)

These are saved verification screenshots of the implemented app. Their product counts and prices are examples, not fixed design requirements.

## 2. Source of truth

| Concern | Maintained source |
| --- | --- |
| Theme colours and font tokens | `apps/web/src/app/globals.css` |
| Layout, component styling, breakpoints, and motion | `apps/web/src/styles/storefront.css` |
| Shared UI primitives | `apps/web/src/components/ui/` |
| Storefront compositions | `apps/web/src/components/` |
| Page-specific compositions | `apps/web/src/views/` |
| Category, collection, and language treatments | `apps/web/src/data/landingData.ts` |
| Book normalization and price formatting | `apps/web/src/data/books.ts` |
| Client state and transient feedback | `apps/web/src/stores/storefront-store.ts` |
| Catalogue caching and refresh | `apps/web/src/features/catalogue/queries.ts` |
| Form schemas and shared data contracts | `packages/shared/src/index.ts` |

The stylesheet contains context-specific rules and later overrides. The computed style of the relevant page and viewport is authoritative; an early selector alone may not describe its final appearance.

## 3. Colour system

### Core semantic palette

| Token | Value | Current role |
| --- | --- | --- |
| `--color-brand` | `#E52B2F` | Primary brand red, actions, highlights |
| `--color-brand-soft` | `#DC2626` | Alternate red and primary-action hover treatments; despite its name, this is not a pale tint |
| `--color-ink` | `#111827` | Main text and strong neutral elements |
| `--color-muted` | `#4B5563` | Supporting copy on light surfaces |
| `--color-surface` | `#FFFFFF` | Main shopping surfaces and inverse text in dark contexts |

Existing aliases connect older selectors to the theme: `--red` → brand, `--soft-red` → brand-soft, `--muted` → muted, and `--panel` → surface.

### Supporting palette used by the app

| Theme token | Value | Common use |
| --- | --- | --- |
| `--color-tone-09090b` | `#09090B` | Dark editorial banner foundation |
| `--color-tone-0f172a` | `#0F172A` | Strong commerce text and prices |
| `--color-tone-a1a1aa` | `#A1A1AA` | Supporting copy on dark banners |
| `--color-tone-e5e7eb` | `#E5E7EB` | Card borders and dividers |
| `--color-tone-cbd5e1` | `#CBD5E1` | Checkout input borders |
| `--color-tone-f1f5f9` | `#F1F5F9` | Soft neutral cover backgrounds |
| `--color-tone-16a34a` | `#16A34A` | Savings and positive cues |
| `--color-tone-ef4444` | `#EF4444` | Error borders and promotional accents |
| `--color-tone-fef2f2` | `#FEF2F2` | Pale red feedback surfaces |

Additional `--color-tone-*` values preserve the app's existing gradients, illustrations, and section treatments. They are implementation palette tokens, not a fully rationalized semantic scale.

### Category accents

Children's Books uses pink `#EC4899`; Fiction uses blue `#3B82F6`; Non-Fiction uses green `#10B981`; Classics uses amber `#F59E0B`; Teen & Young Adult uses violet `#8B5CF6`. These are configured in `landingData.ts` through theme variables.

**Guidance:** use core semantic tokens for shared UI. Keep category accents local to discovery treatments. Reuse an existing supporting token before adding another colour, and give new reusable roles meaningful names. Do not silently rename or consolidate current tokens without visual checks.

## 4. Typography

| Family | Implementation | Role |
| --- | --- | --- |
| Inter | `--font-sans: "Inter", Arial, sans-serif` | Body copy, navigation, forms, product cards, and most commerce information |
| Oswald | `--font-display: "Oswald", sans-serif` | Condensed hero and editorial headings; some styles add Impact as a fallback |
| Playfair Display | Imported through Google Fonts | Available for selected editorial treatments; not the default UI face |

Inter weights 400–900 and Oswald weights 500–700 are imported in the root layout. Some CSS requests other weights, which the browser may synthesize; a CSS weight declaration does not guarantee a separately loaded font file.

### Existing role examples

| Role / selector | Current styling |
| --- | --- |
| Home hero / `.hero h1` | Oswald, 700, `clamp(42px, 3.8vw, 68px)`, line-height 1.05, uppercase; responsive rules also apply |
| Editorial page title / `.page-header-banner .catalog-title` | Oswald through the base title rule, 800, `clamp(28px, 3.2vw, 40px)`, line-height 1.15, white |
| Banner kicker | 11px, 800, uppercase, 2.5px tracking |
| Banner description | 14.5px, 400, line-height 1.6, muted inverse colour |
| Book title / `.card-title` | Inter, 14px, 600, line-height 1.35; two-line clamp |
| Card sale price / `.card-sale-price` | Inter, 16px, 800 |
| Card MRP | Inter, 12px, 500, struck-through amount |
| Authentication labels | 13px, 600 |
| Checkout labels | 13.5px, 600 |
| Inline error text | 12px, 500 |

These are component roles, not a universal type scale. **Guidance:** inherit the relevant role when adding a matching component; avoid applying a global font-size reset that changes established screens.

## 5. Layout, spacing, and responsive behavior

The global desktop page gutter is `clamp(28px, 4vw, 78px)`. Page and mobile rules may override surrounding spacing. Keep primary content aligned to its page's existing gutters.

Spacing is currently component-defined, not a named token scale. Common examples include 6–8px within fields, 8–14px within compact controls, 16–24px within cards and panels, and larger responsive gaps between sections. **Guidance:** prefer a 4px rhythm for new layouts where it fits, while retaining existing component-specific values.

| Pattern | Existing treatment |
| --- | --- |
| Desktop catalogue | A 240px filter column plus flexible results column; gap `clamp(24px, 3vw, 44px)` |
| Desktop shelf rail | Five-card calculation with 24px gaps in the base shelf rule; smaller viewport rules adjust the rail |
| Book covers | Base card cover area has a 3:4 aspect ratio; foreground and contextual overrides determine image fitting |
| Editorial page banner | Base padding `38px var(--page-gutter) 32px` |
| Cart drawer | Right-aligned, width `min(440px, 100vw)`, full viewport height |
| Authentication fields | Stacked label/control structure with a 6px gap |

### Breakpoint families in use

- **850px:** primary navigation switches to its compact/mobile arrangement.
- **900px:** catalogue/filter and several commerce layouts adapt; some desktop rules begin at 901px.
- **640px:** many mobile spacing, shelf, and content adjustments.
- **768px and 1024px:** used by selected discovery and animation layouts.
- Other component-specific thresholds include 540, 600, 860, 1080, 1160, and 1400px.

There is no single universal breakpoint map. **Guidance:** extend a component's existing media queries rather than replacing them with Tailwind's default breakpoints. On narrow screens, retain mobile navigation, filter-drawer access, readable prices, and the current checkout action placement.

## 6. Shape, borders, elevation, and imagery

| Element | Existing example |
| --- | --- |
| Book card | 12px radius; 1px `#E5E7EB` border; base shadow `0 2px 8px rgba(0,0,0,.05)` |
| Book-card hover/focus-within | 4px upward lift, stronger border, shadow `0 10px 24px rgba(0,0,0,.09)` |
| Authentication input | 8px radius, 1px border, 10px × 14px padding |
| Checkout input | 6px radius, 1px border, 11px × 14px padding |
| Hero action | Base 6px radius and 46px minimum height within `.hero-actions` |
| Card cart button | Base 34px circular control |
| Count badges and filter chips | Rounded/pill treatments, depending on context |
| Cart backdrop | 65% black overlay with 4px backdrop blur |

Book cards combine a decorative blurred backdrop with a foreground cover. The foreground has meaningful title/author alt text; the decorative image is hidden from assistive technology. Failed card-cover loads fall back to `/brand/classic.webp`.

**Guidance:** preserve context-specific image fitting. Do not impose a universal crop or aspect ratio on every image. Keep cover text legible where possible, avoid stretching artwork, and retain overlays that support text contrast in image-led sections.

## 7. Component library

### Shared primitives

All storefront buttons, inputs, labels, textareas, and native selects use editable local components in `components/ui`.

| Component | Contract |
| --- | --- |
| `Button` | Radix Slot + CVA. Supports `asChild`, native button props, and React 19 refs. Default variant and size are `storefront`. |
| `Input` | Native input semantics, including text, radio, and other supplied input types; forwards native props and classes. |
| `Textarea` | Native multiline control, retaining page-specific styling. |
| `NativeSelect` | Native select behavior and keyboard interaction, retaining the current dropdown appearance. |
| `Label` | Native label with `htmlFor` support. |

The **`storefront` Button variant intentionally adds no default dimensions or visual classes**. Existing classes supply the actual design. Other available variants are default, destructive, outline, secondary, ghost, and link; sizes include default, sm, lg, and icon. These alternatives are available but are not a reason to restyle existing screens.

```tsx
import { Button } from "@/components/ui/button";

// Keep this inside its established styling context.
<Button type="button" className="cta" onClick={handleAdd}>
  Add to Cart
</Button>
```

The `.cta` class primarily supplies colour. Padding and sizing may come from a parent scope or another component class; do not assume this example alone defines a complete new button layout.

### Storefront compositions

| Component / pattern | Purpose and behavior to retain |
| --- | --- |
| Header + TopTicker | Logo, desktop navigation, compact navigation, search, cart access, account menu, promotional strip |
| BookCard | Cover, discount ribbon, title, sale price, MRP, add control; card opens product detail and add does not trigger navigation |
| Shelf | Heading, View All action, horizontal book rail, directional controls |
| FilterSidebar | Grouped filters and selected states; mobile filter drawer; clear actions |
| CartDrawer | Item list, quantities, removal, totals, empty state, and checkout navigation |
| CategoryLandingPage | Accent-led category, collection, or language showcase and related discovery paths |
| StorefrontShell | Shared navigation, main content, sustainability section, footer, cart drawer, and toast placement |
| Sustainability sections | Existing image-led/bento communication of environmental benefits |
| Footer | Category, collection, company, and support navigation |

Admin/POS screens, tables, and reporting charts are not part of the current storefront. Unmounted starter helpers were removed during cleanup; future features should introduce components when they have a concrete use.

## 8. States and feedback

| State | Current implementation / guidance |
| --- | --- |
| Default | Preserve the surrounding page's colour, dimensions, and typography. |
| Hover | Buttons and cards use contextual colour, shadow, or lift feedback. |
| Keyboard focus | Global buttons, links, and inputs have a 2px ink outline with a 3px offset; some form scopes replace this with their own focus treatment. |
| Selected | Filters, navigation, thumbnails, and payment options use their existing active classes and indicators. |
| Added to cart | BookCard swaps its cart icon for a check and guards repeat clicks for approximately 1.4 seconds. |
| Toast | Zustand owns the message; it clears after approximately 2.2 seconds. |
| Form error | Checkout uses a red border/pale red field state and inline error text. Keep validation tied to the shared schema. |
| Submitting | Checkout retains its existing submitting/disabled behavior. Avoid accepting duplicate submissions. |
| Empty | Cart, wishlist, search, and orders use their existing contextual messages and recovery actions. |
| Catalogue refresh | Existing server-seeded content remains visible while TanStack Query refreshes; failed background refreshes retain the last data. |

**Guidance:** design explicit loading, error, empty, and success states for each new feature. Do not imply that every current screen implements the same state styling or announcement behavior.

## 9. Motion and interaction

Existing interaction transitions commonly last 180–300ms. Examples include the card's 220ms lift, cover's 300ms scale, and cart drawer's 250ms slide-in. The home hero advances approximately every 6.5 seconds. Surprise Stack includes a custom orbital animation.

The stylesheet contains a reduced-motion rule that shortens animations/transitions and disables smooth scrolling. Surprise Stack also checks the user's reduced-motion preference and stops its base orbit speed.

**Guidance:** keep new motion purposeful and compatible with reduced motion. Preserve carousel controls, scroll positioning, and action feedback; avoid adding animation merely to signal that the stack has changed.

## 10. Content and commerce conventions

- Use short, direct action labels: **Add to Cart**, **View All**, **Clear All**, **Sign In**, and **Create Account**.
- Format money through `formatPrice` using the rupee symbol and Indian number formatting, such as `₹1,499`.
- Show sale price as the main value. Show struck-through MRP only when it exceeds the sale price.
- Keep product discount values derived from normalized data; do not separately hardcode marketing percentages in a reusable card.
- Distinguish book weight, order quantity, and price. Follow existing formatting helpers for environmental savings.
- Preserve genre, collection, language, and author terminology used by the catalogue.
- Keep error and empty-state copy specific to the action, with an obvious next step.
- Treat existing environmental claims as supplied product content, not independently verified claims. New quantified claims need their own evidence.

## 11. Accessibility guidance and known gaps

The app already provides labelled form fields, many named icon controls, decorative-image handling, focus styles, and reduced-motion support. This is not an accessibility certification.

Before extending or releasing a flow, verify keyboard operation, focus visibility, accessible names, error association, contrast over artwork, and screen-reader feedback. Use colour with text or another visible indicator. Check touch-target dimensions; a 34px visual cart control does not by itself establish a 44px touch target.

Specific follow-ups visible in the current source:

- BookCard's outer clickable `article` has no equivalent keyboard-navigation behavior. Prefer an accessible product link when addressing this in a separately tested implementation change.
- CartDrawer uses an `aside` and overlay. Modal semantics, focus trapping/restoration, and Escape-key dismissal need explicit verification or implementation.
- Toast markup is a visual message container; live-region announcements are not established by the current component.
- Global focus styling does not explicitly cover every native control, such as all select and textarea contexts. Review each context rather than assuming uniform coverage.

These are documented follow-ups; creating this document does not modify the current behavior.

## 12. Implementation and ownership rules

1. Add or reuse palette values in `@theme`; reference variables or matching Tailwind utilities in components and the active stylesheet.
2. Use shared UI primitives instead of adding another native-control implementation in a view.
3. Use existing storefront variants and classes when extending an established screen. Keep Tailwind Preflight disabled unless a deliberate, separately verified change is approved.
4. Keep shared shopper state in the provider-scoped Zustand store. Preserve the `bbk_*` storage keys and hydration behavior.
5. Use the shared catalogue query for interactive catalogue consumers. Retain Next.js server data as the initial render and preserve background-refresh continuity.
6. Reuse shared Zod schemas and React Hook Form patterns where already established. Do not create conflicting validation rules for the same data contract.
7. Keep authenticated backend concerns and credentials out of UI components. Existing local account, message, and order flows remain prototype behavior; visual design does not make them production services.
8. Inspect the full CSS cascade before changing a component. Avoid adding another broad override where a scoped change will do.

### Verification for future changes

- Compare the affected screen on desktop and mobile, including long titles, empty results, missing images, and validation states where relevant.
- Check add-to-cart, quantity changes, wishlist persistence, navigation, and checkout whenever shared commerce components change.
- Run `pnpm typecheck`, `pnpm build`, and relevant unit/browser tests for implementation changes.
- Retain product/catalogue screenshot baselines. Broader visual coverage is recommended; current saved comparisons are not a guarantee for every screen and state.
- Update this document when introducing a reusable pattern, changing a foundation, or intentionally changing an existing interaction.

## 13. Quick handoff checklist

- [ ] Matches the existing dark-shell / light-commerce visual hierarchy.
- [ ] Uses the existing logo, font roles, theme tokens, and icon conventions (`react-icons`, primarily Feather in commerce controls).
- [ ] Reuses the right shared primitive and storefront composition.
- [ ] Keeps cover treatment, price hierarchy, and responsive spacing consistent.
- [ ] Handles keyboard, focus, error, empty, loading, and reduced-motion needs appropriate to the feature.
- [ ] Preserves stored shopper data and existing route behavior.
- [ ] Has relevant visual and functional evidence for any implementation change.
