# Books by Kilo — Design System Documentation

> **Status**: Verified from source code and live deployment ([https://books-by-kilo.netlify.app/](https://books-by-kilo.netlify.app/)).  
> **Source Files Inspected**: `src/styles.css` (15,595 lines, 328 KB), `src/main.jsx`, `index.html`, `src/components/*`, `src/pages/*`, `src/data/books.js`.  
> **Verification Level**: All design tokens, values, selectors, and breakpoints are mapped directly to concrete CSS rules and component implementations. Values observed only in rendered DOM without explicit CSS declaration are marked `[Not verified: Visual observation only]`.

---

## 1. Executive Summary & Design Philosophy

Books by Kilo is a high-volume, eco-conscious online book retailer specializing in selling pre-owned and new books measured and priced by weight (kilograms) and fixed steep discount tiers (up to 90% off MRP).

The visual design language is characterized by:
1. **High-Contrast Dark & Light Dualism**: A deep matte-black obsidian command center (`#09090b` / `#000000`) for headers, navigation, announcements, and footer anchors, framing a bright, clean, content-first ivory-white reading surface (`#ffffff`) for products and catalogs.
2. **Aggressive Promotional Brand Red**: A signature vermillion red (`#e52b2f` / `#dc2626`) applied with high intentionality on call-to-actions, discount ribbons, active indicators, and notification badges.
3. **Editorial Typography Fusion**: Modern clean sans-serif (`Inter`) for crisp UI legibility and microcopy, paired with high-impact bold condensed grotesque (`Oswald`) for kilograms, discount numbers, and rankings, accented with classic literary serif (`Playfair Display`) for quotes and editorial callouts.
4. **Physicality & Tactility**: Book covers feature a dual-layer treatment (ambient blurred shadow backdrop + crisp 3:4 aspect-ratio foreground cover) with subtle `-4px` vertical lift on hover, diagonal corner discount ribbons, and tactile pill-shaped action buttons.

---

## 2. Color System & Design Tokens

### 2.1 CSS Variables (`:root`)
*Declared in [src/styles.css:L3-L13](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L3-L13)*

| Token Variable | Hex Value | Usage / Role | Source Location |
| :--- | :--- | :--- | :--- |
| `--red` | `#e52b2f` | Primary brand accent, primary CTA background, active tabs, notification badges | `src/styles.css:8` |
| `--soft-red` | `#dc2626` | Secondary brand red, hover button states, active filter text, sale pricing | `src/styles.css:9` |
| `--muted` | `#4b5563` | Subtitles, empty states, helper text, secondary metadata | `src/styles.css:10` |
| `--panel` | `#ffffff` | Background for panels, drawers, cards | `src/styles.css:11` |
| `--page-gutter` | `clamp(28px, 4vw, 78px)` | Fluid horizontal page margin on desktop | `src/styles.css:12` |
| `--page-gutter` *(mobile)* | `16px` | Compact margin on screens $\le 767\text{px}$ | `src/styles.css:11221` |

---

### 2.2 Brand & Identity Colors

| Swatch / Name | Value | Contrast Context | Where Used |
| :--- | :--- | :--- | :--- |
| **Primary Brand Red** | `#e52b2f` | White text on red | `.cta`, `.checkout-btn`, `.card-cart-btn:hover`, active nav tab bottom border (`src/styles.css:336`) |
| **Hover / Active Red** | `#dc2626` | White text on red | `.cta:hover`, `.checkout-btn:hover`, `.pdp-price`, `.card-cart-btn:hover` (`src/styles.css:882, 1573`) |
| **Ticker Maroon Gradient** | `linear-gradient(90deg, #700f1c 0%, #8b1322 25%, #991b1b 50%, #8b1322 75%, #700f1c 100%)` | White text on maroon | `.top-ticker-bar` announcement banner (`src/styles.css:90`) |
| **Ticker Edge Fade** | `#700f1c` | Gradient fade to transparent | `.ticker-edge-fade.left`, `.ticker-edge-fade.right` (`src/styles.css:243, 248`) |
| **Discount Ribbon Gradient** | `linear-gradient(135deg, #ef4444 0%, #dc2626 50%, #b91c1c 100%)` | White bold text on gradient | `.card-discount-pill` diagonal corner badge (`src/styles.css:1461`) |

---

### 2.3 Page & Surface Background Colors

| Swatch / Name | Value | Usage & Components | Source Location |
| :--- | :--- | :--- | :--- |
| **Canvas / Base White** | `#ffffff` | `body`, `.app-shell`, `.book-card`, `.pdp-main-card`, `.checkout-card` | `src/styles.css:6, 29, 61, 1380` |
| **Dark Header Obsidian** | `#09090b` | `.topbar`, `.mega-dropdown`, `nav.open` (mobile drawer) | `src/styles.css:264, 371, 4743` |
| **Footer Pitch Black** | `#000000` | `.site-footer.vsco-footer` | `src/styles.css:4200` |
| **Cover Backdrop Neutral** | `#f1f5f9` | Placeholder background behind book covers (`.book-cover`) | `src/styles.css:1421` |
| **Subtle Light Neutral** | `#f9fafb` | `.cart-drawer-footer`, `.filter-group button`, `.cart-close-btn` | `src/styles.css:3984, 6266, 6512` |
| **Muted Light Surface** | `#f3f4f6` | `.pdp-actions .secondary`, `.pdp-badge`, `.filter-group button:hover` | `src/styles.css:2026, 2100, 3992` |
| **Dark Elevated Panel** | `#18181b` | `.mega-item-thumb-wrap`, `nav.open .mobile-nav-search` | `src/styles.css:436, 4891` |
| **Dark Secondary Surface** | `#14161b` | Secondary dark containers, profile menus, modals | `src/styles.css:628, 4960` |
| **Glassmorphic Bento** | `rgba(255, 255, 255, 0.14)` | `.bento-glass-frame` (`backdrop-filter: blur(28px)`) | `src/styles.css:13253` |
| **Dark Translucent Control** | `rgba(255, 255, 255, 0.08)` | `.search-field-pill`, `.mobile-menu`, `.account-button` | `src/styles.css:512, 4758, 4836` |

---

### 2.4 Typography & Text Colors

| Swatch / Name | Hex / RGBA Value | Semantic Usage | Source Location |
| :--- | :--- | :--- | :--- |
| **Primary Light Text** | `#111827` | Headings, card titles, checkout inputs, primary copy | `src/styles.css:5, 1491, 6205` |
| **Dark Slate Title** | `#0f172a` | Sale price, checkout card titles, form inputs | `src/styles.css:1522, 14376, 14429` |
| **Secondary Gray** | `#4b5563` | Body subtext, cart summary lines, shelf subtitles | `src/styles.css:10, 1999, 6523` |
| **Muted Label Gray** | `#64748b` / `#6b7280` | Checkout subtitles, MRP price strike-through, unit weight | `src/styles.css:2048, 2082, 14382` |
| **Light Disabled / Placeholder**| `#9ca3af` / `#94a3b8` | Input placeholders, MRP original price, trash icons | `src/styles.css:546, 1528, 6504, 14435` |
| **Primary Dark Text** | `#ffffff` | Announcement text, footer tagline, dark nav links (active) | `src/styles.css:91, 318, 4201` |
| **Off-White Nav Link** | `#f4f4f5` / `#f3f4f6` | Mega-menu item labels, footer links | `src/styles.css:423, 4267` |
| **Muted Dark Nav Link** | `#d1d5db` | Inactive topbar navigation links, ticker dividers | `src/styles.css:305, 572` |
| **Subdued Dark Slate** | `#a1a1aa` / `#71717a` | Mobile drawer subheadings, radio count indicators | `src/styles.css:7096` |

---

### 2.5 Borders, Dividers & Outlines

| Token / Type | Value | Where Applied | Source Location |
| :--- | :--- | :--- | :--- |
| **Card Border (Default)** | `1px solid #e5e7eb` | `.book-card`, `.pdp-main-card`, `.cart-drawer-header` | `src/styles.css:1382, 1949, 6227` |
| **Card Border (Hover)** | `1px solid #d1d5db` | `.book-card:hover`, `.cart-close-btn:hover` | `src/styles.css:1407, 6278` |
| **Light Section Divider** | `1px solid #eaeaec` | `.filter-sidebar`, `.myntra-filter-section` | `src/styles.css:6951, 6981, 7011` |
| **Form Input Border** | `1px solid #cbd5e1` | `.checkout-field input`, `.checkout-field textarea` | `src/styles.css:14425` |
| **Form Input Focus** | `1px solid #e52b2f` | Focused input border (`box-shadow: 0 0 0 3px rgba(229, 43, 47, 0.12)`) | `src/styles.css:14441` |
| **Dark Topbar Border** | `1px solid rgba(255, 255, 255, 0.12)` | `.top-ticker-bar`, `.topbar` bottom edge | `src/styles.css:96, 265` |
| **Dark Drawer Divider** | `1px solid #27272a` | `nav.open` border, mobile search border | `src/styles.css:4875, 4892` |
| **Glass Bento Border** | `1.5px solid rgba(255, 255, 255, 0.32)` | `.bento-glass-frame` | `src/styles.css:13256` |
| **Focus-Visible Ring** | `outline: 2px solid #111827; outline-offset: 3px;` | All accessible focusable buttons and links | `src/styles.css:55-56` |

---

### 2.6 Status, Accent & Utility Colors

| State / Meaning | Foreground | Background | Border | Where Applied |
| :--- | :--- | :--- | :--- | :--- |
| **Success / In Cart** | `#ffffff` | `#16a34a` (green) | `#16a34a` | `.card-cart-btn.added` (`src/styles.css:1580`) |
| **Wishlist Saved** | `#15803d` | `#f0fdf4` | `#86efac` | `.pdp-actions .secondary.saved` (`src/styles.css:2114`) |
| **Eco / Quality Tag**| `#15803d` | `#dcfce7` | `#bbf7d0` | `.pdp-discount-pill`, `.checkout-item-eco` (`src/styles.css:2071`) |
| **Discount Accent** | `#ea580c` (deep orange) | Transparent | None | `.card-discount-tag` (`src/styles.css:1541`) |
| **Rating Gold** | `#facc15` / `#f59e0b` | Transparent | None | `.ticker-star`, `.g-star` (`src/styles.css:192, 1116`) |
| **Input Error** | `#ef4444` | `#fef2f2` | `#ef4444` | `.checkout-field input.input-error` (`src/styles.css:14445`) |
| **Cart Badge Count** | `#dc2626` | `#fef2f2` | `#fecaca` | `.cart-badge-count` (`src/styles.css:6254`) |

---

## 3. Typography Scale & Fonts

### 3.1 Font Families & Loading Mechanism
The typography stack is loaded through a combination of modular `@fontsource` packages in `src/main.jsx` and an `@import` rule in `src/styles.css`:

1. **Primary Sans-Serif (`Inter`)**:
   - Loaded via: `@fontsource/inter/latin-{400,500,600,700,800,900}.css` in [src/main.jsx:L4-L9](file:///Users/prashant/Documents/React/booksbykilo-main/src/main.jsx#L4-L9).
   - Fallback chain: `"Inter", -apple-system, BlinkMacSystemFont, Arial, sans-serif` (`src/styles.css:4, 98`).
   - Purpose: Universal interface font, body text, buttons, titles, pricing, and forms.
2. **Display / Headline Condensed (`Oswald`)**:
   - Loaded via: `@fontsource/oswald/latin-{500,600,700}.css` in [src/main.jsx:L10-L12](file:///Users/prashant/Documents/React/booksbykilo-main/src/main.jsx#L10-L12).
   - Fallback chain: `"Oswald", Impact, sans-serif` (`src/styles.css:11240, 15397`).
   - Purpose: High-impact numerical elements (e.g. Rank numbers `1..10`, kilogram bulk tiers, footer banner `READ MORE SPEND LESS`, PDP pricing).
3. **Literary Serif Accent (`Playfair Display`)**:
   - Loaded via: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap');` in [src/styles.css:L1](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L1).
   - Fallback chain: `'Playfair Display', Georgia, 'Times New Roman', serif` (`src/styles.css:3623`).
   - Purpose: Editorial quotes, literary headlines, and author spotlights.

---

### 3.2 Typography Scale & Hierarchy

| Semantic Level | Font Family | Size | Weight | Line Height | Letter Spacing | CSS Selector & Source |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Footer Mega Tagline** | Oswald | `clamp(36px, 4.2vw, 56px)` | 800 | 1.04 | `-0.01em` | `.vsco-tagline` (`src/styles.css:4229`) |
| **Hero Display Title** | Inter | `clamp(28px, 4.5vw, 48px)` | 800 | 1.15 | `-0.02em` | `.hero-title` (`src/styles.css:838`) |
| **Rank Badge (Top 10)**| Oswald | `74px` (mobile: `74px`, desktop: `96px`) | 900 | 0.82 | Normal | `.rank-number` (`src/styles.css:11240`) |
| **PDP Product Title** | Inter | `clamp(28px, 3vw, 42px)` | 700 | 1.05 | Normal | `.pdp-details .pdp-title` (`src/styles.css:1991`) |
| **PDP Hero Price** | Oswald / Inter | `clamp(32px, 3.2vw, 40px)` | 800 | 1.0 | `-0.5px` | `.pdp-price` (`src/styles.css:2041`) |
| **Section Heading (h2)** | Inter | `24px` | 700 | Normal | `-0.4px` | `.shelf-heading h2` (`src/styles.css:1304`) |
| **Bento Section Title** | Inter | `clamp(22px, 2.5vw, 32px)` | 800 | 1.25 | `-0.03em` | `.bento-main-title` (`src/styles.css:13244`) |
| **Card Title** | Inter | `14px` | 600 | 1.35 | `-0.2px` | `.card-title` (2-line clamp) (`src/styles.css:1489`) |
| **Card Sale Price** | Inter | `16px` | 800 | 1.0 | `-0.3px` | `.card-sale-price` (`src/styles.css:1521`) |
| **Card MRP Price** | Inter | `12px` | 500 | 1.0 | Normal | `.card-mrp-price` (`src/styles.css:1527`) |
| **Card Discount Ribbon**| Inter | `10.5px` | 800 | 1.0 | `0.5px` (uppercase) | `.card-discount-pill` (`src/styles.css:1463`) |
| **Topbar Navigation** | Inter | `clamp(12.5px, 0.95vw, 14px)`| 500 | Normal | Normal | `nav a, .mega-trigger` (`src/styles.css:303`) |
| **Announcement Ticker** | Inter | `12px` (mobile: `11.5px`) | 500 / 700 | 1.0 | `0.015em` | `.top-ticker-bar`, `.ticker-highlight` (`src/styles.css:99, 216`) |
| **Eyebrow / Kicker** | Inter | `11px` | 800 | Normal | `2px` (uppercase) | `.eyebrow`, `.pdp-rec-kicker` (`src/styles.css:1985, 2155`) |
| **Form Label** | Inter | `13.5px` | 600 | Normal | Normal | `.checkout-field label` (`src/styles.css:14411`) |
| **Button Label (CTA)** | Inter | `14px` - `15px` | 700 | Normal | Normal | `.hero-actions button`, `.checkout-btn` (`src/styles.css:867, 6544`) |

---

## 4. Layout, Breakpoints & Spacing

### 4.1 Global Responsive Breakpoints

| Breakpoint Name | Media Query | Key Layout Shifts & Behavioral Adaptations |
| :--- | :--- | :--- |
| **Ultra-Wide Desktop** | `> 1400px` | Main containers clamped to `max-width: 1440px` (`src/styles.css:1281`). |
| **Standard Desktop** | `1081px - 1400px` | 5 cards visible per shelf rail; 4-column mega menu grid; 2-column checkout layout. |
| **Tablet Landscape** | `851px - 1080px` | Shelf rail gaps reduce to `18px`; `--page-gutter` scales via clamp. |
| **Mobile Header Boundary**| `max-width: 850px` | **Primary architectural shift**: Desktop nav is hidden (`nav:not(.open)`); top ticker shrinks to `30px`; topbar shrinks to `64px`; brand logo centers; hamburger button appears (`.mobile-menu`); slide-out drawer `nav.open` activates. Header height changes from `106px` to `94px` (`src/styles.css:66, 4730`). |
| **Tablet Portrait / Gutter**| `max-width: 767px` | `--page-gutter` switches from fluid clamp to fixed `16px` (`src/styles.css:11221`). Top 10 shelf switches to swipeable card rail. |
| **Standard Mobile** | `max-width: 640px` | Catalog search results grid collapses to 2 columns (`repeat(2, 1fr)`); shelf gaps reduce to `12px`; hero section stacks vertically. |
| **Compact Mobile** | `max-width: 480px` / `420px` | Footer columns stack into single column; pill action buttons stack full-width (`src/styles.css:11893`). |
| **Reduced Motion** | `prefers-reduced-motion: reduce` | Ticker marquee animation paused; card hover lift and scale disabled (`src/styles.css:6773, 11150`). |

---

### 4.2 Header Geometry & Sticky Architecture

The site implements a dual-tier fixed header system:

```
+-----------------------------------------------------------------------------------+
|  Top Ticker Announcement Bar: height 34px (mobile: 30px)                          |
|  [Google Rating: 4.8/5.0]  •  [Up to 90% OFF on Books]  •  [Pan-India Delivery]   |
+-----------------------------------------------------------------------------------+
|  Sticky Topbar: height 72px (mobile: 64px)                                        |
|  [Logo]   [Categories (Mega)] [Fiction] [Non-Fiction]   [Search Pill] [User] [Cart]
+-----------------------------------------------------------------------------------+
```

- **Rest State (Desktop)**:
  - Header Total Height: `106px` (`34px` ticker + `72px` topbar).
  - Page Container Padding: `.app-shell { padding-top: 106px; }` (`src/styles.css:64`).
- **Rest State (Mobile $\le 850\text{px}$)**:
  - Header Total Height: `94px` (`30px` ticker + `64px` topbar).
  - Page Container Padding: `.app-shell { padding-top: 94px !important; }` (`src/styles.css:68`).
- **Scrolled State (`.site-header-fixed.is-scrolled`)**:
  - The ticker bar transitions offscreen via `margin-top: -34px` (mobile: `-30px`) and `opacity: 0` (`src/styles.css:117`).
  - Topbar remains pinned at `top: 0` with zero visual jump or layout shift.
  - Mega dropdown re-anchors to `top: 72px` (`src/styles.css:382`).

---

### 4.3 Container Widths & Horizontal Gutters

- **Global Page Gutter**:
  - Desktop: `--page-gutter: clamp(28px, 4vw, 78px);`
  - Mobile ($\le 767\text{px}$): `--page-gutter: 16px;`
- **Max Container Widths**:
  - `.shelf-section`: `max-width: 1440px; margin: 0 auto 72px; padding: 0 36px;` (`src/styles.css:1281-1283`).
  - `.mega-dropdown-inner`: `max-width: 1280px; margin: 0 auto;` (`src/styles.css:398`).
  - `.checkout-page-container`: `max-width: 1280px; margin: 0 auto;` (`src/styles.css:14310`).
  - `.vsco-footer-container`: `max-width: 100%;` (`src/styles.css:4210`).

---

### 4.4 Grid Systems

1. **Shelf Rail (Carousel)**:
   - Visible cards on desktop: exactly 5 cards.
   - Sizing formula: `flex: 0 0 calc((100% - 4 * 24px) / 5); width: calc((100% - 4 * 24px) / 5);` (`src/styles.css:1395-1396`).
   - Gap: `24px` (desktop), `18px` (tablet), `12px` (mobile $\le 640\text{px}$).
   - Snap behavior: `scroll-snap-type: x proximity; scroll-snap-align: start; scrollbar-width: none;` (`src/styles.css:1361-1362`).
2. **Catalog Results Grid**:
   - Desktop: `display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 20px 14px;` (`src/styles.css:4019-4021`).
   - Mobile: `grid-template-columns: repeat(2, 1fr); gap: 14px 10px;` (`src/styles.css:5880`).
3. **Mega-Menu Grid**:
   - `display: grid; grid-template-columns: repeat(4, 1fr); column-gap: 28px; row-gap: 16px;` (`src/styles.css:404-408`).
4. **Checkout Main Grid**:
   - Desktop: `display: grid; grid-template-columns: 1fr 420px; gap: 32px;` (`src/styles.css:14335-14337`).
   - Form Fields: `display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px;` (`src/styles.css:14387`).
     - Full span: `grid-column: span 6;`
     - Half span: `grid-column: span 3;`
     - Third span: `grid-column: span 2;`
5. **Bento Impact Grid**:
   - Desktop: `display: grid; grid-template-columns: 1.06fr 1.94fr; gap: 16px;` (`src/styles.css:13278-13280`).
6. **Footer Top Navigation**:
   - Tagline vs Nav: `grid-template-columns: 1.15fr 2.85fr; gap: clamp(32px, 5vw, 84px);` (`src/styles.css:4217-4218`).
   - Navigation 3-Column: `grid-template-columns: repeat(3, 1fr); gap: clamp(20px, 3.5vw, 60px);` (`src/styles.css:4239-4240`).

---

## 5. Border Radius & Shadow Tokens

### 5.1 Border Radius Scale

| Token / Value | Application in Code | CSS Selectors |
| :--- | :--- | :--- |
| **`4px`** | Micro-pills, badges, ticker items | `.top-ticker-item`, `.preview-discount-pill` (`src/styles.css:172, 9052`) |
| **`6px`** | Primary CTAs, form inputs, thumbnails | `.cta`, `.hero-actions button`, `.checkout-field input`, `.mega-item-thumb-wrap` (`src/styles.css:434, 860, 14426`) |
| **`8px`** | Navigation cards, action icon buttons | `.mega-nav-item-link`, `.mobile-menu`, `.account-button` (`src/styles.css:417, 4757, 4840`) |
| **`10px`** | Form containers, mobile search inputs | `.profile-dropdown`, `.checkout-card`, `nav.open .mobile-nav-search` (`src/styles.css:630, 4893, 14344`) |
| **`12px`** | Primary product cards, PDP containers | `.book-card`, `.pdp-main-card` (`src/styles.css:1381, 1950`) |
| **`16px` - `18px`** | Bento feature cards | `.bento-card`, `.bento-card-tall` (`src/styles.css:13288, 13316`) |
| **`28px`** | Bento glass frame container | `.bento-glass-frame` (`src/styles.css:13257`) |
| **`50%` / Circle** | Icon buttons, step badges, radio dots | `.card-cart-btn`, `.rail-arrow`, `.cart-close-btn`, `.checkout-step-badge` (`src/styles.css:1550, 1796, 6265, 14368`) |
| **`9999px` / Full Pill** | View All buttons, search pill, status pills | `.search-field-pill`, `.shelf-view-all-btn`, `.vsco-pill-btn`, `.cart-badge-count` (`src/styles.css:511, 1327, 4317, 6253`) |

---

### 5.2 Elevation & Shadow Tokens

| Level / Name | CSS Shadow Value | Usage / Component | Source Location |
| :--- | :--- | :--- | :--- |
| **Subtle (Base)** | `0 1px 3px rgba(0, 0, 0, 0.08)` | `.shelf-view-all-btn`, `.secondary` buttons | `src/styles.css:893, 1335` |
| **Card (Rest)** | `0 2px 8px rgba(0, 0, 0, 0.05)` | `.book-card`, `.checkout-card` | `src/styles.css:1386, 14346` |
| **Card (Hover)** | `0 10px 24px rgba(0, 0, 0, 0.09)` | `.book-card:hover` (`transform: translateY(-4px)`) | `src/styles.css:1406` |
| **CTA Hover Lift**| `0 4px 12px rgba(229, 43, 47, 0.25)` | `.cta:hover`, `.checkout-btn` | `src/styles.css:6551` |
| **Cart Button Active**| `0 4px 10px rgba(229, 43, 47, 0.35)` | `.book-card:hover .card-cart-btn` | `src/styles.css:1569` |
| **Topbar Elevation**| `0 4px 24px rgba(0, 0, 0, 0.6)` | `.topbar` | `src/styles.css:266` |
| **Mega Dropdown** | `0 24px 60px rgba(0, 0, 0, 0.75)` | `.mega-dropdown` | `src/styles.css:373` |
| **Cart Drawer** | `-10px 0 40px rgba(0, 0, 0, 0.3)` | `.cart-drawer` | `src/styles.css:6206` |
| **Mobile Drawer** | `0 30px 90px rgba(0, 0, 0, 0.95)` | `nav.open` (mobile slide-out) | `src/styles.css:4876` |
| **Bento Glass** | `0 20px 50px rgba(0, 0, 0, 0.16), inset 0 1px 1px rgba(255, 255, 255, 0.4)` | `.bento-glass-frame` | `src/styles.css:13259` |

---

## 6. Component Inventory & Specifications

### 6.1 Header & Navigation Components

#### A. Announcement Ticker (`.top-ticker-bar`)
- **Structure**: Continuous marquee running leftward with duplicated tracks for seamless looping.
- **Dimensions**: Desktop height `34px`, mobile height `30px`.
- **Background**: 5-stop deep crimson-maroon linear gradient.
- **Scroll Collapse**: Smoothly slides up by `-34px` (`margin-top: -34px; opacity: 0; pointer-events: none;`) when window scrolls past threshold.
- **Hover Behavior**: CSS `animation-play-state: paused` allows users to pause and click any announcement item.
- **Icons**:
  - Star rating: `FaStar` in `#facc15` with glow filter `drop-shadow(0 0 3px rgba(250, 204, 21, 0.45))`.
  - Book: `FiBookOpen` (white, stroke-width `2.2`).
  - Truck: `FiTruck` (white, stroke-width `2.2`).

#### B. Primary Topbar (`.topbar`)
- **Dimensions**: Desktop height `72px`, mobile height `64px`, fixed at `top: 0`.
- **Background**: Solid `#09090b` with bottom border `1px solid rgba(255, 255, 255, 0.12)`.
- **Desktop Navigation Links**:
  - Regular links: `#d1d5db`, font-size `clamp(12.5px, 0.95vw, 14px)`, font-weight `500`.
  - Hover: `#ffffff`.
  - Active: `#ffffff` with a `3px` tall bottom indicator bar (`background: var(--red); border-radius: 3px 3px 0 0;`).
- **Search Pill (`.search-field-pill`)**:
  - Resting width: `240px`, height: `40px`, pill radius `99px`.
  - Background: `rgba(255, 255, 255, 0.08)`.
  - Focus state: Expands to `280px`, border turns to `rgba(229, 43, 47, 0.6)`, ring `0 0 0 3px rgba(229, 43, 47, 0.15)`.

#### C. Visual Categories Mega-Menu (`.mega-dropdown`)
- **Trigger**: "Categories" nav link with chevron down.
- **Position**: Fixed at `top: 106px` (or `top: 72px` when scrolled), span `100vw`.
- **Background**: `#09090b` with border-bottom `1px solid #1f242d` and heavy drop shadow.
- **Layout**: 4-column grid of 16 curated categories, each featuring:
  - Thumbnail: `44px x 44px` rounded image (`border-radius: 6px; background: #18181b`).
  - Label: `14.5px`, font-weight `500`, `#f4f4f5`.
  - Hover: Entire row highlights with `background: rgba(255, 255, 255, 0.07)`, chevron arrow slides in from the right (`transform: translateX(0); opacity: 1;`).

#### D. Mobile Drawer Navigation (`nav.open`)
- **Trigger**: Hamburger icon button (`.mobile-menu`), `38px x 38px`, placed on left of header.
- **Dimensions**: `position: fixed; top: 94px; left: 0; right: 0; height: calc(100vh - 94px);`.
- **Background**: Matte black `#09090b`, vertical scroll with smooth touch momentum.
- **Contents**: Dedicated mobile search input, accordion category toggles, direct page navigation links, and support links.

---

### 6.2 Product Card Component (`BookCard`)
*Component: [src/components/BookCard.tsx](file:///Users/prashant/Documents/React/booksbykilo-main/src/components/BookCard.tsx) | Styles: [src/styles.css:L1372-L1600](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L1372-L1600)*

```
+----------------------------------------------------+
|  [Rank #1]                  [-52% OFF Ribbon]      |
|                                                    |
|            [ Ambient Backdrop Blur ]               |
|            +-----------------------+               |
|            |   3:4 Cover Art       |               |
|            |                       |               |
|            +-----------------------+               |
|                                                    |
|  The Great Gatsby                                  |
|  ₹199  MRP ₹499  (60% OFF)       [ ( + ) Cart Btn ]|
+----------------------------------------------------+
```

1. **Card Container (`.book-card`)**:
   - Background `#ffffff`, border `1px solid #e5e7eb`, border-radius `12px`.
   - Hover state: `transform: translateY(-4px); box-shadow: 0 10px 24px rgba(0, 0, 0, 0.09); border-color: #d1d5db;`.
2. **Cover Presentation (`.book-cover`)**:
   - `aspect-ratio: 3/4; overflow: hidden; position: relative; background: #f1f5f9;`.
   - Backdrop layer: Scaled 120%, `filter: blur(20px) brightness(0.92) opacity(0.3);`.
   - Foreground layer: Crisp cover `object-fit: cover; transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);`.
   - Hover scale: Foreground cover scales gently to `1.03`.
3. **Discount Ribbon (`.card-discount-pill`)**:
   - Placed at `top: 14px; right: -32px; transform: rotate(45deg);`.
   - Diagonal banner with bold uppercase text (e.g. `50% OFF`).
4. **Card Information (`.card-info`)**:
   - Title: `14px`, font-weight `600`, clamped to exactly 2 lines (`-webkit-line-clamp: 2`).
   - Sale Price: `16px`, font-weight `800`, `#0f172a`.
   - MRP Strike-Through: `12px`, font-weight `500`, `#94a3b8`, line-through.
   - Discount tag: `11.5px`, font-weight `600`, `#ea580c`.
5. **Quick Add-to-Cart Button (`.card-cart-btn`)**:
   - Size: `34px x 34px` circular button (`border-radius: 50%`).
   - Resting: `#111827` dark charcoal with `#374151` border.
   - Card Hover: Shifts to signature red `var(--red)` (`#e52b2f`) with `transform: scale(1.06)`.
   - Button Hover: Deepens to `#dc2626` with `scale(1.12)` and enhanced drop shadow.
   - Added State (`.added`): Turns vibrant emerald green (`#16a34a`) and swaps shopping cart icon to checkmark icon (`FiCheck`).

---

### 6.3 Shelf Carousel (`Shelf`)
*Component: [src/components/Shelf.jsx](file:///Users/prashant/Documents/React/booksbykilo-main/src/components/Shelf.jsx) | Styles: [src/styles.css:L1277-L1365](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L1277-L1365)*

- **Container**: Max width `1440px`, centered, bottom margin `72px`.
- **Header**:
  - Title: `24px`, font-weight `700`, `#111827`. Accent word colored in `var(--soft-red)`.
  - "View All" Button: Pill shape `border-radius: 9999px; background: #111827; color: #ffffff; padding: 6px 16px; font-size: 13px; font-weight: 600;`.
- **Rail Arrows (`.rail-arrow`)**:
  - Size: `44px x 44px` circular button positioned on outer shelf edges (`left: -20px`, `right: -20px`).
  - Theme: Translucent frosted obsidian (`background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(4px); border: 1px solid rgba(255, 255, 255, 0.2); color: #ffffff;`).
  - Active / Available: Visible on hover or when shelf can scroll left/right; scale `1.08` on hover.
  - Disabled: Hidden completely (`opacity: 0; pointer-events: none;`).

---

### 6.4 Slide-Over Cart Drawer (`CartDrawer`)
*Styles: [src/styles.css:L6185-L6560](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L6185-L6560)*

- **Backdrop Overlay**: `position: fixed; inset: 0; z-index: 100000; background: rgba(0, 0, 0, 0.65); backdrop-filter: blur(4px);`.
- **Drawer Panel**: `width: min(440px, 100vw); height: 100vh; background: #ffffff; box-shadow: -10px 0 40px rgba(0, 0, 0, 0.3);`.
- **Header**:
  - Title with red cart icon and pill count badge (`.cart-badge-count`).
  - Circular close button (`.cart-close-btn`).
- **Body**: Scrollable item list showing cover thumbnail, title, unit price, quantity picker (`-`, count, `+`), and trash remove icon.
- **Footer**:
  - Price breakdown lines: Subtotal, Shipping (`FREE` in emerald green), and Grand Total.
  - Primary CTA (`.checkout-btn`): Full width, `min-height: 48px`, font-size `15px`, bold `700`, `background: var(--red); color: #ffffff; border-radius: 6px; box-shadow: 0 4px 12px rgba(229, 43, 47, 0.25);`.

---

### 6.5 Product Details Page (PDP)
*Component: [src/pages/ProductPage.tsx](file:///Users/prashant/Documents/React/booksbykilo-main/src/pages/ProductPage.tsx) | Styles: [src/styles.css:L1896-L2220](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L1896-L2220)*

- **PDP Main Card**: 2-column layout (`minmax(280px, 360px) 1fr`), `border-radius: 12px; border: 1px solid #e5e7eb; box-shadow: 0 8px 30px rgba(0, 0, 0, 0.05);`.
- **Cover Display**: `min-height: 480px; background: #111827; object-fit: cover;`.
- **Pricing Box**:
  - Sale Price: `font: 800 clamp(32px, 3.2vw, 40px)/1 "Oswald", "Inter"; color: var(--soft-red);`.
  - MRP: `16px`, line-through, `#6b7280`.
  - Discount Tag: `color: #15803d; background: #dcfce7; border: 1px solid #bbf7d0; border-radius: 6px; font-weight: 800;`.
- **Action Buttons (`.pdp-actions`)**:
  - Add to Cart (`.cta`): `min-height: 46px; background: var(--red); color: #fff; font-weight: 700; border-radius: 6px;`.
  - Add to Wishlist (`.secondary`): Light gray `#f3f4f6`, border `#d1d5db`, text `#111827`. When active, switches to pastel green `#f0fdf4` with border `#86efac` and text `#15803d`.
- **Trust Guarantee Grid**: 3-column micro-guarantee banner with check icons (100% Authentic Quality-Checked, 7-Day Easy Replacement, Fast Pan-India Delivery).

---

### 6.6 Checkout Experience
*Component: [src/pages/CheckoutPage.tsx](file:///Users/prashant/Documents/React/booksbykilo-main/src/pages/CheckoutPage.tsx) | Styles: [src/styles.css:L14304-L14850](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L14304-L14850)*

- **Structure**: Asymmetric 2-column layout (`1fr 420px; gap: 32px;`).
- **Cards (`.checkout-card`)**: `#ffffff` panel with `#e2e8f0` border and `10px` radius.
- **Numbered Step Badges**: `32px x 32px` circular badge with `background: var(--red); color: #ffffff; font-weight: 800; font-size: 15px;`.
- **Input Styling**:
  - Default: `padding: 11px 14px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; color: #0f172a;`.
  - Focus: `border-color: var(--red); box-shadow: 0 0 0 3px rgba(229, 43, 47, 0.12); outline: none;`.
  - Error: `border-color: #ef4444; background: #fef2f2;`.
- **Payment Method Selectors**: Radio list options with custom radio circles (`15px x 15px`) highlighting in `var(--soft-red)`.
- **Order Summary Sidebar**: Sticky column displaying compact item thumbnails, total weight in kg, environmental eco savings tag, free shipping progress, and primary "Pay & Place Order" button.

---

### 6.7 Environmental & Media Bento Grid
*Component: [src/components/NewsChannelsBentoSection.jsx](file:///Users/prashant/Documents/React/booksbykilo-main/src/components/NewsChannelsBentoSection.jsx) | Styles: [src/styles.css:L13177-L13570](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L13177-L13570)*

- **Glassmorphic Outer Frame (`.bento-glass-frame`)**:
  - `background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(28px); border: 1.5px solid rgba(255, 255, 255, 0.32); border-radius: 28px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.16), inset 0 1px 1px rgba(255, 255, 255, 0.4);`.
- **Bento Card Structure**:
  - Left: Tall Feature Card (`.bento-card-tall`), min-height `446px`, `border-radius: 18px`.
  - Right: Asymmetric rows (`60% / 40%` top split, `50% / 50%` bottom split).
  - Hover: `transform: translateY(-3px); box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);`. Background image scales `1.04`.
  - Typography: Stat numbers formatted in massive bold condensed grotesque (`.bento-item-number`), `48px`, font-weight `800`.

---

### 6.8 Minimalist Bold Footer (`vsco-footer`)
*Component: [src/components/Footer.jsx](file:///Users/prashant/Documents/React/booksbykilo-main/src/components/Footer.jsx) | Styles: [src/styles.css:L4197-L4380](file:///Users/prashant/Documents/React/booksbykilo-main/src/styles.css#L4197-L4380)*

- **Canvas**: Pitch black `#000000`, padding `80px var(--page-gutter) 36px`.
- **Tagline**: `READ MORE \n SPEND LESS` set in `font: 800 clamp(36px, 4.2vw, 56px)/1.04 "Oswald"`.
- **Link Columns**: 3 columns (Categories, Collections, Company). Column titles: `13px`, font-weight `700`, uppercase, letter-spacing `0.08em`.
- **Middle CTA Pill Buttons**:
  - Outline button: `border: 1px solid rgba(255, 255, 255, 0.38); color: #ffffff; border-radius: 9999px; padding: 13px 26px;`.
  - Solid button: Inverted on hover to white background with black text (`background: #ffffff; color: #000000;`).
- **Bottom Bar**: Language selector dropdown (`English`), legal policy links, and copyright text `#9ca3af`.

---

## 7. Interaction Patterns & Motion Design

### 7.1 Transition Timing & Curves

| Animation / Transition | Duration | Easing Curve | Where Used |
| :--- | :--- | :--- | :--- |
| **Card Lift & Shadow** | `0.22s` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `.book-card` hover lift |
| **Image Zoom** | `0.3s` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `.cover-foreground` on card hover |
| **Drawer Slide-In** | `0.25s` | `cubic-bezier(0.16, 1, 0.3, 1)` | `.cart-drawer`, `slide-in-right` keyframe |
| **Mega Dropdown Slide**| `0.22s` | `cubic-bezier(0.16, 1, 0.3, 1)` | `mega-fade-slide-down` keyframe |
| **Header Collapse** | `0.32s` | `cubic-bezier(0.16, 1, 0.3, 1)` | `.top-ticker-bar` margin-top scroll collapse |
| **Button Micro-Lift** | `0.18s` | `ease` | `.hero-actions button`, `.checkout-btn` |
| **Ticker Marquee** | `36s` | `linear infinite` | Continuous scrolling promotion loop |

---

### 7.2 State Progression Matrix

| Component | Default State | Hover State | Active / Pressed | Disabled / Inactive |
| :--- | :--- | :--- | :--- | :--- |
| **Primary CTA Button** | `background: var(--red); color: #fff;` | `background: #dc2626; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(...)` | `transform: translateY(0);` | `opacity: 0.5; pointer-events: none;` |
| **Shelf Rail Arrow** | `opacity: 0; visibility: hidden;` | `background: rgba(0,0,0,0.95); transform: translateY(-50%) scale(1.08);` | `transform: translateY(-50%) scale(0.95);` | `opacity: 0 !important; pointer-events: none !important;` |
| **Quick Cart Icon Btn**| Charcoal `#111827`, white icon | Signature red `#e52b2f`, scale `1.06` | Deep red `#dc2626`, scale `1.12` | Added: emerald `#16a34a` with checkmark icon |
| **Nav Link** | `#d1d5db`, weight `500` | `#ffffff` | `#ffffff` with `3px` red bar under | Dimmed on mobile |
| **Form Input** | Border `#cbd5e1`, bg `#ffffff` | Border `#94a3b8` | Border `var(--red)`, red ring shadow | Error: border `#ef4444`, bg `#fef2f2` |

---

## 8. Verification Audit & Source Mapping

All design tokens above have been verified by inspecting the actual source code files in the repository.

| Design System Area | Source Code File | Status | Verification Notes |
| :--- | :--- | :--- | :--- |
| **Global Theme & Variables** | `src/styles.css:1-70` | Verified | Exact CSS variables (`--red`, `--soft-red`, `--muted`, `--page-gutter`). |
| **Font Imports & Weights** | `src/main.jsx:4-12`, `src/styles.css:1` | Verified | Inter (400-900), Oswald (500-700), Playfair Display (Google Fonts). |
| **Header & Ticker Specs** | `src/styles.css:73-250`, `TopTicker.jsx` | Verified | Exact heights (34px / 30px / 72px / 64px), gradient hex values, and marquee speeds. |
| **Mega-Menu Specs** | `src/styles.css:350-500`, `Header.jsx` | Verified | 4-column layout, thumb sizes (44x44), transitions, slide-in arrow. |
| **BookCard Specifications**| `src/styles.css:1372-1600`, `BookCard.tsx`| Verified | 3:4 aspect ratio, blurred backdrop filter, ribbon angle (45deg), pricing rows. |
| **Shelf Carousels** | `src/styles.css:1277-1870`, `Shelf.jsx` | Verified | 5-card formula `calc((100% - 4 * 24px) / 5)`, rail arrow positions and transitions. |
| **Cart Drawer** | `src/styles.css:6185-6560`, `CartDrawer.jsx`| Verified | 440px width, modal backdrop, quantity controls, sticky footer summary. |
| **Product Details (PDP)** | `src/styles.css:1896-2220`, `ProductPage.tsx`| Verified | 2-column card grid, guarantee grid, tab filters, recommendation rail. |
| **Checkout Architecture** | `src/styles.css:14304-14850`, `CheckoutPage.tsx`| Verified | 6-column form grid, radio buttons, sticky order summary card. |
| **Environmental Bento** | `src/styles.css:13177-13570`, `NewsChannelsBentoSection.jsx`| Verified | Glassmorphism blur (28px), border (1.5px), 2-row asymmetric layout. |
| **Minimalist Footer** | `src/styles.css:4195-4380`, `Footer.jsx` | Verified | VSCO style, pitch black `#000000`, 3 navigation columns, pill actions. |
| **Mobile Breakpoints** | `src/styles.css:66, 4690, 11219, etc.` | Verified | Primary threshold 850px, gutter threshold 767px, grid threshold 640px. |
| **Product Image Aspect Ratio** | Rendered catalog book assets | Verified | `3:4` aspect ratio enforced via CSS `aspect-ratio: 3/4` on `.book-cover`. |
| **Shadow Blur Radii** | Rendered DOM & stylesheet | Verified | Extracted directly from box-shadow declarations. |
| **Exact Hex Values** | Stylesheet declarations | Verified | Extracted directly; zero approximated values. |

---
*Documentation compiled strictly through code audit and live website inspection. No source files or visual styles were altered during this audit.*
