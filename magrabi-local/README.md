# magrabi-local

A local, fully interactive frontend replica of the MAGRABi UAE e-commerce site
(<https://www.magrabi.com/ae-en/>), built as a **baseline for later UX work**.
It reproduces the current design and flows as they are. It is not a redesign.

> Not affiliated with MAGRABi. For internal design research only. Nothing in this
> project talks to MAGRABi's payment, authentication, insurance or order systems,
> and no real customer data is collected. Pages are served with `noindex`.

## Run it

Requires Node 18.18+ (tested with Node 22).

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run typecheck`, `npm run build`, `npm start`.

Product and banner images are hot-linked from MAGRABi's public CDNs
(`mcdn.magrabi.com`, `cdn.sanity.io`), so images need an internet connection.

## Project structure

```
MAGRABI_WEBSITE_REFERENCE.md   Findings from the live site: tokens, measurements, routes, per-page notes
src/
  app/                          Next.js App Router pages (one folder per route)
  components/
    layout/                     Header, announcement bars, mega menu, mobile menu, footer, overlays
    product/                    Product card, carousel, listing (filters/sort), gallery, PDP,
                                contact-lens form, lens configurator
    home/                       Hero carousel
    cart/ account/              Cart summary, order tracking timeline
    ui/                         Icons, price, drawer/modal, accordion, breadcrumb, spinner, SimBadge
    StaticPage.tsx              Policy / information pages
  data/                         Local mock data: products, navigation, listings, stores, FAQs, blog,
                                asset URLs (all remote URLs live in assets.ts)
  lib/
    store.tsx                   App state (cart, favourites, user, addresses, prescriptions, orders,
                                appointments, locale, cookie choice), persisted to localStorage
    format.ts search.ts         Money/VAT/date helpers, product search
  styles/                       tokens.css (design tokens), base, layout, product, pages
```

Each feature is its own component with its own CSS section, so a single area
(for example the PDP, filters or checkout) can be redesigned without touching the rest.

## Routes

| Area | Routes |
|---|---|
| Home | `/` |
| Category landings | `/sunglasses`, `/eyeglasses`, `/contact-lenses`, `/accessories` |
| Listings (PLP) | `/c/[slug]`, e.g. `sunglasses-all`, `sunglasses-men`, `sunglasses-women`, `sunglasses-kids`, `eyeglasses-all`, `clear-contact-lenses`, `color-contact-lenses`, `accessories-chains`, `new-in`, `end-of-year-sale`, `ai-glasses` |
| Brands | `/brands` (A–Z index), `/brands/[slug]` |
| Search | `/search?q=…` and the header search overlay |
| Product (PDP) | `/p/[sku]`: sunglasses (e.g. `21005002`), eyeglasses with lens configurator (e.g. `98000001`), contact lenses with prescription form (e.g. `189978022`), accessories |
| Cart & checkout | `/cart`, `/checkout` |
| Favourites | `/favorites` |
| Account | `/my-account`, `/my-account/orders`, `/my-account/orders/[id]`, `/my-account/addresses`, `/my-account/prescriptions`, `/my-account/appointments`, `/my-account/profile` |
| Orders | `/track-order` |
| Stores & services | `/find-store`, `/book-eyetest` |
| Content | `/faqs`, `/blogs`, `/blogs/[slug]`, `/our-story`, `/customer-service`, `/contact-us`, `/static/click-and-collect`, `/guide/akoni-lens-personalization`, `/vto` |
| Policies | `/privacy-policy`, `/terms-and-conditions`, `/shipping-and-delivery`, `/returns-and-refunds`, `/payment-methods` |

## What is verified vs. simulated

**Verified against the live site** (inspected December 2026; see `MAGRABI_WEBSITE_REFERENCE.md`, items marked [V]):
- Design tokens: colours, type scale, spacing, radii, header/nav/bar heights, container and grid widths.
- Header, announcement bars, mega-menu content, footer columns, USP strip, locale modal.
- Home page section order and content, PLP layout (filters, sort, 4-column grid, Load More), PDP layout,
  variant tiles, fit selection, info tabs.
- Lens configurator steps and prices (Single Vision / Computer / Frame Only; Economical 661.50, Computer 819.00).
- Contact-lens PDP form (pack size, sphere power, boxes, two different powers).
- Find-a-store list (real store names and addresses; phone numbers masked), eye-test types and prices, FAQ groups,
  empty-cart state, login drawer layout.
- Product names, prices, sale prices, colours and images for the catalogue in `src/data/products.ts`.

**Simulated locally.** Each is marked in the UI with a yellow `SIMULATED` / `Use dummy data` badge:
- **Cart, favourites, addresses, prescriptions, orders, appointments**: stored in `localStorage` (`magrabi-local:v1`).
  Clearing site data resets everything.
- **Sign-in / register**: any e-mail works; the password is discarded and never stored. Social login buttons only simulate.
- **Checkout**: only *Cash on Delivery* can be selected; card / Apple Pay / tabby are visible but disabled, so no payment
  details can ever be entered. Placing an order just writes a local order record.
- **Order tracking**: status advances with the order's age (Processing → Shipped after 2 min → Out for Delivery after
  10 min → Delivered after 30 min).
- **Promo codes**: `LOCAL10` takes 10 off; anything else is rejected.
- **Click & Collect / Find in Store stock, eye-test time slots, "Use my location"**: generated deterministically.
- **Prescription upload**: files stay in the browser; nothing is uploaded.
- **Newsletter, WhatsApp chat launcher, share**: show feedback only.

**Inferred, not observed.** These steps could not be completed on the live site without a real account or transaction,
so they follow the site's visual language but their exact layout is a best guess:
- Checkout steps, account pages, order detail/tracking, eye-test steps 2–4 (store, date & time, details).

## Known limitations

- **Fonts**: the headline font *29LT Bukra* is licensed. It is only used if installed locally (`local()`); otherwise a
  similar fallback renders. Body text uses *Public Sans* from Google Fonts, as on the live site.
- **Assets** are hot-linked rather than bundled. Six brand logos that the CDN refuses outside the live site
  (PRADA, Versace and others) fall back to text. Some products have only three gallery shots on the CDN; these are listed in
  `THREE_IMAGES` in `products.ts`.
- **Catalogue** is a representative subset (~73 products), not the full range.
- **Map**: the store locator shows a placeholder with relative pins instead of Google Maps.
- **Virtual Try-On** is not replicated; `/vto` is an information page.
- **Cookie banner**: not observed on the live UAE site. The replica's banner is labelled *Replica only*.
- **Locales**: only UAE / English. Arabic (RTL) and the KSA store are not replicated. Switching country or language just
  stores the choice.
- **Blog and policy copy** is placeholder text; live editorial and legal content is not reproduced.
- **Search** matches product name, brand, colour, shape and category only; there is no fuzzy matching or suggestions API.
