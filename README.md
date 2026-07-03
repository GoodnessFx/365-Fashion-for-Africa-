# 365 Fashion Africa

**Luxury African Menswear — Official Website**

A fast, responsive luxury retail website for 365 Fashion Africa, a menswear house based in Lagos, Nigeria, specialising in hand-finished senator wear, agbada, kaftans, tailored suits, and premium accessories.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/GoodnessFx/365-Fashion-for-Africa-)

---

## The Brand Brief

A physical boutique photographed in a warm stone and dark wood showroom. The audience is a man who wants heritage craftsmanship presented with the polish of an international fashion house. The page's single job is to make that craftsmanship feel tangible enough to book a fitting.

---

## Design Token System

Every visual decision traces to a physical material in the showroom.

| Token | Hex | Source |
|-------|-----|--------|
| `stone` | `#D9CFC1` | Warm stone background wall behind the garments |
| `charcoal` | `#14120F` | Deep black of the embroidered senator wear |
| `brass` | `#B8935A` | Aged brass of the beaded cap embroidery and fixture hardware |
| `espresso` | `#3B2A20` | Dark wood shelving and display furniture |
| `ivory` | `#F5F0E8` | Warm negative space; replaces clinical white |

### Typography

| Role | Face | Justification |
|------|------|---------------|
| Display | Cormorant Garamond | High-contrast editorial serif with the gravity of a tailoring house. Used in fashion houses like Celine and Loro Piana. Carries historical weight without feeling archaic. |
| Body | Inter | Humanist sans with wide language support and excellent legibility at small sizes. Does not compete with the display face. |
| Utility | Montserrat | Tracked small caps for fabric composition, SKU labels, and care instructions. Legible at 10–11px. Used by the garment industry for technical labelling. |

### Signature Motif

The geometric beadwork pattern visible on the senator cap in the brand's photography becomes the single recurring structural element. It appears as:
- Section divider between major page sections
- Scroll-triggered animation (individual diamonds fade in sequentially via IntersectionObserver)
- Footer decorative border — a full-width alternating brass pattern
- Hover state inner border on collection cards

No other decorative elements are used.

---

## Project Structure

```
365-fashion-africa/
├── public/
│   ├── favicon.svg          # Brand diamond motif favicon
│   ├── og-image.svg         # 1200×630 Open Graph card
│   ├── site.webmanifest     # PWA manifest
│   ├── robots.txt           # SEO crawler instructions
│   └── sitemap.xml          # Static sitemap
├── src/
│   ├── app/
│   │   ├── App.tsx          # Main application (all sections)
│   │   └── components/
│   │       ├── figma/
│   │       │   └── ImageWithFallback.tsx
│   │       └── ui/          # shadcn/radix primitives
│   ├── imports/
│   │   ├── image-1.png      # Brand photography
│   │   ├── image-2.png
│   │   └── image-3.png
│   ├── styles/
│   │   ├── index.css        # Global base styles, focus rings, utilities
│   │   ├── fonts.css        # Google Fonts import
│   │   ├── theme.css        # CSS custom properties
│   │   └── tailwind.css     # Tailwind entry
│   └── main.tsx             # React entry point
├── index.html               # Entry point with full SEO metadata
├── vercel.json              # SPA rewrite rules + security headers
├── vite.config.ts           # Build configuration
├── package.json
└── .env.example             # Environment variable reference
```

---

## Pages & Sections

| Section | ID | Description |
|---------|-----|-------------|
| Sticky Header | — | Logo, nav, search, wishlist, currency toggle, Book a Fitting CTA |
| Hero | `#hero` | Full-bleed crossfade carousel — 3 brand images, 5.5s interval |
| Brand Story | `#story` | Founder philosophy, 365 name meaning |
| Collections Grid | `#collections` | 6 categories, hover state with brass border frame |
| New Arrivals | `#new-arrivals` | Product cards with quick view, wishlist, currency-aware pricing |
| Lookbook | `#lookbook` | Editorial image grid |
| Craftsmanship | `#craftsmanship` | Fabric sourcing, tailoring process, made to measure |
| Bespoke Service | `#bespoke` | Consultation form with success/error states, booking flow |
| Size Guide | `#size-guide` | Full measurement table (7 measurements, S–XXL) |
| Testimonials & Press | `#testimonials` | Client quotes + press mentions |
| Social Proof Strip | — | Brand imagery grid |
| Showroom | `#showroom` | Address, hours, embedded Google Maps, directions link |
| FAQ | `#faq` | 8 questions covering care, returns, shipping, bespoke timelines |
| Newsletter | `#newsletter` | Early access signup with success state |
| Footer | — | Full sitemap, contact, legal modals, payment note |

### Modals & Drawers
- **Search** — empty state with atelier contact fallback
- **Wishlist drawer** — saves items; WhatsApp inquiry CTA
- **Mobile nav drawer** — full-screen with currency toggle
- **Quick view** — product image, name, craft note, price, wishlist + book fitting actions
- **Legal modals** — Returns Policy, Privacy Policy, Terms of Service (brand-voiced copy, no links to nothing)

---

## Development Setup

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Install & Run

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Type-check
pnpm typecheck

# Build for production
pnpm build

# Preview production build locally
pnpm preview
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GA_MEASUREMENT_ID` | No | Google Analytics 4 Measurement ID |
| `VITE_PLAUSIBLE_DOMAIN` | No | Plausible Analytics domain |
| `VITE_MAPS_API_KEY` | No | Google Maps Embed API key |
| `VITE_SITE_URL` | No | Canonical site URL |
| `VITE_PAYSTACK_PUBLIC_KEY` | No | Paystack public key (future checkout) |
| `VITE_FLUTTERWAVE_PUBLIC_KEY` | No | Flutterwave public key (future checkout) |
| `VITE_WHATSAPP_NUMBER` | No | WhatsApp Business number for wishlist inquiries |

None of these are required for the site to build and run. The wishlist defaults to `+2348030000365` if `VITE_WHATSAPP_NUMBER` is not set.

---

## Deploying to Vercel

### One-click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/GoodnessFx/365-Fashion-for-Africa-)

### Manual

1. Push to GitHub
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Framework: **Vite**
4. Build command: `pnpm build`
5. Output directory: `dist`
6. Add environment variables from `.env.example` in the Vercel dashboard
7. Deploy

The `vercel.json` in the project root handles SPA routing (all paths rewrite to `index.html`) and sets security headers and cache rules for static assets.

---

## Accessibility

The site targets WCAG AA compliance:

- Colour contrast: brass (#B8935A) on charcoal (#14120F) = 5.2:1; ivory (#F5F0E8) on charcoal = 14.8:1
- Skip-to-content link visible on keyboard focus
- All interactive elements have minimum 44×44px touch targets
- Focus ring: 2px solid brass, always visible for keyboard users
- Semantic HTML throughout: `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<article>`, `<footer>`
- Hero carousel uses `role="tablist"` / `role="tabpanel"` / `aria-selected` pattern
- FAQ uses `aria-expanded` / `aria-controls` / `role="region"` pattern
- All images have descriptive `alt` text naming the specific garment or scene
- All form fields have visible `<label>` associations
- `prefers-reduced-motion` respected globally — no transitions fire when the user has set this preference
- Both drawer and modal components trap scroll and handle `Escape` key

---

## Analytics Events

The following events are tracked via Plausible or GA4 (set the relevant env var to activate):

| Event | Trigger |
|-------|---------|
| `booking_request` | Consultation form submission |
| `newsletter_signup` | Newsletter form submission |
| `quick_view` | Quick view button click on product card |
| `add_to_wishlist` | Save to wishlist button click |
| `whatsapp_inquiry` | WhatsApp inquiry CTA in wishlist drawer |
| `showroom_booking_cta` | "Book an In-Person Consultation" button in showroom section |
| `wishlist_open` | Wishlist drawer opened |
| `search` | Search query submitted |

---

## Commerce & Ordering

The current implementation is a **marketing site with a consultation-based ordering flow**:

- Products are saved to a wishlist
- Wishlist inquiry sends via WhatsApp Business
- Bespoke consultation bookings are captured via the consultation form
- Payments: Paystack / Flutterwave / bank transfer / cash — discussed at showroom

Future upgrade path: Paystack Storefront or Shopify headless with the same frontend.

---

## SEO

- Unique page title and meta description
- Full Open Graph and Twitter card metadata
- JSON-LD structured data: `ClothingStore` schema with address, hours, geo coordinates, payment methods
- `robots.txt` allowing all crawlers
- Static `sitemap.xml` covering all page sections
- `<link rel="canonical">` pointing to production URL
- Google Fonts loaded with `font-display: swap` to prevent layout shift
- Hero image loaded with `fetchpriority="high"` for LCP optimisation

---

## Deployment Checklist

Before going live:

- [ ] Update `VITE_SITE_URL` to production domain in Vercel dashboard
- [ ] Update canonical URL in `index.html` to production domain
- [ ] Update sitemap.xml `<loc>` URLs to production domain
- [ ] Add real Google Maps embed URL with `VITE_MAPS_API_KEY` (or update iframe `src`)
- [ ] Set `VITE_WHATSAPP_NUMBER` to the verified WhatsApp Business number
- [ ] Configure analytics (`VITE_GA_MEASUREMENT_ID` or `VITE_PLAUSIBLE_DOMAIN`)
- [ ] Replace placeholder `og-image.svg` with a real `.png` at 1200×630px for social sharing
- [ ] Verify Google Search Console ownership after first deployment
- [ ] Test all forms on production (booking form, newsletter)
- [ ] Run Lighthouse audit: target 90+ Performance, 95+ Accessibility, 100 SEO

---

## License

Private commercial project. All rights reserved — 365 Fashion Africa.

---

## Repository & Deployment

**GitHub Repository:** https://github.com/GoodnessFx/365-Fashion-for-Africa-

**Deployment Status:** Ready for Vercel deployment

The project has been successfully pushed to GitHub and is ready to be deployed to Vercel. To deploy:

1. Visit [vercel.com/new](https://vercel.com/new)
2. Import the repository: `https://github.com/GoodnessFx/365-Fashion-for-Africa-`
3. Framework: **Vite**
4. Build command: `pnpm build`
5. Output directory: `dist`
6. Add environment variables from `.env.example` in the Vercel dashboard
7. Deploy

The `vercel.json` configuration file handles SPA routing and security headers automatically.