# Noor & Loom Atelier — Luxury Fashion Boutique

An editorial luxury fashion boutique storefront and private Atelier management console built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Framer Motion**. Designed for bespoke Indian couture, handloom silks, tailored menswear, kids festive wear, and WhatsApp concierge styling — with full **English & हिन्दी (Hindi)** bilingual support and adaptive **Light / Dark** theming.

---

## Live Demo

- **Storefront:** `https://Chetanbarfa016.github.io/fashion-boutique/`
- **Admin Console:** `https://Chetanbarfa016.github.io/fashion-boutique/#/admin` (or append `?admin`)

---

## Key Features

### 1. Editorial Storefront
- **Scroll Progress & Announcement Marquee:** Top scroll progress indicator (`ScrollProgressBar`) and pauseable editorial ticker (`EditorialMarquee`).
- **Scroll-Reactive Glass Navbar:** Shrinking glassmorphic header with live `EN | हिन्दी` language toggle, Light/Dark mode toggle, mobile drawer, and WhatsApp Stylist CTA.
- **Parallax Hero Showcase:** Staggered kinetic typography, breathing ambient glow, scroll-linked parallax lookbook frames, floating highlight card, and scroll cue.
- **Boutique Departments (`Shop by Category`):** Interactive category cards with curtain reveals, diagonal silk-sheen hover sweeps, and one-click filtering into the Lookbook.
- **Lookbook Catalog & Quick View:**
  - **Category Selection:** Animated category filter pills with item counts + synced Category dropdown selector.
  - **Size Filtering & Per-Product Sizing:** Filter garments by **Standard (`S–XL`)**, **Numeric (`18–40` in steps of 2)**, or individual sizes. Each garment card displays its own selectable size chips and sends the chosen size directly in the WhatsApp enquiry message.
  - **Live Bilingual Search:** Search across garment titles, categories, fabric notes, descriptions, and sizes in both English and Hindi.
  - **Animated Quick View Dialog:** Native `<dialog>` top-layer modal (`@starting-style` + `allow-discrete` + cross-browser exit fallback) with fabric/fit specs, animated size picker, and direct WhatsApp ordering.
- **Atelier Story, Festive Edits & House Promise:** Scroll-linked craftsmanship showcase, seasonal campaign banner + promo cards, and 6 craft pillars.
- **Patron Testimonials Carousel:** Auto-advancing review stage with Pause/Play, Prev/Next controls, directional blur-to-crisp transitions, and Sample/Verified badges.
- **Contact & Store Visit Section:** Boutique address, hours, Google Maps embed, and accessible contact enquiry form (`:user-invalid` + ARIA live region) that logs enquiries and supports instant WhatsApp continuation.

### 2. Private Admin Console (`#/admin`)
Accessible via `/admin`, `#/admin`, or `?admin` (hidden from public storefront navigation):
- **Explicit Save Changes + Live Preview:** Top header and bottom action bar with **Save Changes** button, unsaved-change indicator, last-saved timestamp, and toast notifications.
- **8 Management Tabs:**
  1. **Enquiries:** View customer enquiries, update status (`New`, `Contacted`, `Resolved`), delete/clear, or reply directly on WhatsApp.
  2. **Brand & Logo:** Edit boutique name, suffix, bilingual subtag, upload custom logo (or URL), and customize Hero & About copy in EN/HI.
  3. **Theme & Colors:** 5 curated luxury color palettes (`Champagne & Rosewood`, `Royal Indigo & Gold`, `Emerald Silk`, `Midnight Noir & Ivory`, `Terracotta & Sand`) plus live primary/secondary color pickers.
  4. **Photos:** Upload and client-side compress (`<canvas>`) or link custom Hero and Atelier photos.
  5. **Contact & Hours (+ Map Location Studio):** Manage WhatsApp number, phone, email, address, opening hours, social links, footer bio, and **Boutique Map Location** (smart Google Maps link/embed parser, 1-click GPS location capture, Latitude/Longitude coordinates, Zoom slider `10–18`, Sync from Address, and Live Map Embed Preview).
  6. **Catalog / Products:** Add, edit, and remove garments; upload photos; set optional price labels; and manage **per-product sizes** with 1-click presets (`S–XL`, `XS–XXL`, `18–40`, `18–28`, `30–40`), individual size toggles, custom size input, and a **Storewide Size Library**.
  7. **Categories & Offers:** Add, edit, or remove boutique departments/categories (bilingual titles, subtitles, tags, photos) and edit the seasonal campaign banner + 3 promo cards.
  8. **Reviews & Backup:** Manage patron testimonials, export full boutique configuration as `.json`, import `.json` backups, or reset to factory defaults.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 19 (`react`, `react-dom`) |
| Build Tool | Vite 8 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS tokens (`light-dark()`) |
| Animations | Framer Motion 12 + native CSS top-layer & `@starting-style` transitions |
| Icons | Lucide React |
| Backend / Cloud Sync | Supabase (PostgreSQL + Auth + Storage + Realtime) |
| Linting | Oxlint (`oxlint` with React & OXC plugins) |

---

## Project Structure

```text
fashion-boutique/
├── public/
│   ├── 404.html                          # GitHub Pages SPA /admin -> #/admin redirect
│   └── favicon.svg
├── src/
│   ├── assets/images/                    # Bundled lookbook & category artwork
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminBrandThemePhotosTabs.jsx
│   │   │   ├── AdminContactCatalogTabs.jsx
│   │   │   ├── AdminEnquiriesTab.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminOffersReviewsTabs.jsx
│   │   ├── AboutUs.jsx
│   │   ├── AdminPortal.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── CatalogSection.jsx
│   │   ├── CategoriesSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── EditorialMarquee.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LegalDialog.jsx
│   │   ├── Navbar.jsx
│   │   ├── OffersSection.jsx
│   │   ├── QuickViewModal.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── WhatsAppFloat.jsx
│   │   └── WhyChooseUs.jsx
│   ├── context/
│   │   ├── LanguageContext.jsx           # EN / HI bilingual state
│   │   ├── SiteSettingsContext.jsx       # Storefront & Admin state + localStorage persistence
│   │   ├── ThemeContext.jsx              # Light / Dark scheme management
│   │   ├── useLanguage.js
│   │   ├── useSiteSettings.js
│   │   └── useTheme.js
│   ├── data/
│   │   ├── categories.js                 # Default 6 boutique categories
│   │   ├── defaultCatalog.js             # Default garments, size presets (S-XL, 18-40) & sortSizes()
│   │   ├── imageMap.js                   # Bundled image resolver
│   │   ├── storeConfig.js                # Brand, theme presets, offers, contact & sizeLibrary defaults
│   │   ├── testimonials.js
│   │   └── whyChooseUs.js
│   ├── i18n/
│   │   └── translations.js               # Complete EN / HI UI dictionary
│   ├── lib/
│   │   └── supabaseClient.js             # Supabase client initialization
│   ├── utils/
│   │   ├── dialogUtils.js                # Top-layer <dialog> animated close helper
│   │   └── imageUtils.js                 # Client-side compression + Supabase Storage upload
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── supabase/
│   └── schema.sql                        # PostgreSQL tables, RLS policies, Storage & Realtime setup
├── .env.example
├── .oxlintrc.json
├── index.html
├── package.json
└── vite.config.js
```

---

## Local Development

### Prerequisites
- **Node.js** 18+ (20+ recommended)
- **npm** 9+

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run linter
npm run lint

# 4. Build production bundle (outputs to dist/)
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Admin Access & Cloud Database Setup (Supabase)

- **Accessing Admin:** Open `#/admin` or `?admin` in the URL (e.g., `https://Chetanbarfa016.github.io/fashion-boutique/#/admin`).
- **Multi-Device Sync:** Storefront settings, catalog garments, categories, testimonials, uploaded photos, and customer enquiries sync via **Supabase** (`store_settings`, `categories`, `catalog_items`, `testimonials`, `enquiries` tables + `boutique-media` Storage bucket + Realtime). `localStorage` acts as an instant offline/initial cache.
- **One-Time Supabase Setup:**
  1. Open your Supabase project → **SQL Editor** → paste and run [`supabase/schema.sql`](supabase/schema.sql).
  2. Go to **Authentication → Users → Add user** and create your Admin email & password (with **Auto Confirm User** enabled).
  3. (Recommended) In **Authentication → Providers / Sign In**, disable public sign-ups so only your created Admin account can sign in.
  4. Sign in at `#/admin`, edit anything, and click **Save & Publish Live** — changes immediately appear across all mobile & desktop devices.

---

## Deployment (GitHub Pages)

`vite.config.js` is pre-configured with `base: './'`, and `public/404.html` routes `/admin` paths cleanly to `#/admin`.

To publish an updated build to GitHub Pages (`gh-pages` branch):

```bash
npm run build
# Push contents of dist/ to the gh-pages branch
```
