# MAGRABi Website Reference (ae-en)

Source: https://www.magrabi.com/ae-en/ — inspected 18 Dec 2026 with the in-app Chromium browser at 1440×900 and 393×852.
The site is a Next.js app (Bootstrap-based CSS, Swiper carousels, Sanity CMS for content imagery, Cloudinary `mcdn.magrabi.com` for product imagery), behind an Azure WAF bot check.

Legend: **[V]** verified on the live site · **[I]** inferred / not fully observed (e.g. needs login or a real order).

---

## 1. Design tokens [V]

### Typography
| Token | Value | Used for |
|---|---|---|
| `--font-body` | **Public Sans** 400/500/600/700 (Google Font) | Body, nav, buttons, product cards |
| `--font-display` | **29LT Bukra** 500/700 (commercial, Arabic/Latin) | Headings (h1–h5), notification bar, section titles |
| `--font-currency` | `CurrencyAED` custom glyph font | The new Dirham symbol before prices |
| Body | 14px / 16.002px (≈1.143), color `#000` | |
| H1 (PLP title) | Bukra 22px/26.4px w500 | |
| Section title (home carousels) | Bukra 22px/26.4px w700, centered | |
| Footer column title | Bukra 16px/19.2px w500 | |
| PDP brand (h1) | Bukra 20px/24px w500 | |
| PDP product title | Public Sans 16px/18.288px w400 | |
| Product card brand | Public Sans 16px/18.288px w600 | |
| Product card name | Public Sans 14px/16px w400 `#3a3a3a`, 1-line ellipsis, padding-right 32px | |
| Old price | 13px w400 `#666`, line-through | |
| Sale price | 14px/16.8px w600 `#d92832` | |
| Discount `-20.00%` | 13px `#666` | |
| Badge ("Bestseller", "New In") | 12px/12px w600 `#3a3a3a` | |
| Main nav item | 14px w600 uppercase, padding 24px 20px, height 60px | |
| Breadcrumb | 14px `#666` | |
| FAQ page H1 | Bukra ~44px w500 | |

> 29LT Bukra is a licensed typeface. The replica ships with a fallback stack (`"29LT Bukra", "Public Sans", sans-serif`) — drop licensed `.woff2` files into `public/fonts/` to match exactly.

### Colours
| Token | Hex | Where |
|---|---|---|
| `--c-black` | `#000000` | Text, primary buttons, promo bar bg |
| `--c-white` | `#ffffff` | Page bg, header bg |
| `--c-mint` | `#e7f3e3` | Top notification bar bg, chat launcher |
| `--c-grey-900` | `#3a3a3a` | Product names, badges, PDP perks |
| `--c-grey-600` | `#666666` | Muted text, old price, breadcrumb |
| `--c-grey-50` | `#fafafa` | Product image background, variant tiles |
| `--c-border` | `#dee2e6` | Inputs, selects |
| `--c-divider` | `#e5e5e5` | Section dividers (approx.) |
| `--c-sale` | `#d92832` | Sale price |
| `--c-sale-nav` | `#ff0004` | "SALE" nav item |
| `--c-tab-dark` | `#2c322b` | Inactive PDP info tabs (pill) |
| `--c-tabby` | `#3effa8` (approx.) | Tabby instalment chip |

### Shape & spacing
- Page gutter: **48px** desktop (container 1344px at 1440), **16px** mobile.
- Buttons: radius **800px** (full pill), primary height 48px, padding 15px 16px, 14px w700.
- Small pill buttons ("Try Them On", favourite): white, radius 800px, 12px w600, 22–30px high.
- Inputs/selects: radius 4px, border 1px `#dee2e6`, height 40px, padding 10.8px 16px.
- Variant tiles (PDP): 102×102, radius 6px, bg `#fafafa`, selected = 1px black border.
- Product image: aspect ≈ 324:386 (0.84) on PLP, bg `#fafafa`, no radius.
- Home carousels: slide 253px wide, 20px gap, 5 per view at 1440.
- PLP grid: 4 columns × 324px, 16px gutter, rows ~650px including info.
- PDP: thumbnails 88×106 column at left (x=48), main gallery 596×718 (horizontal scroll), info column 560px at x=832.

---

## 2. Global components [V]

| Component | Notes |
|---|---|
| Notification bar | 40px, mint bg, Bukra 14px w500, "Order before 12:00 PM for Same-Day Delivery*", close ✕ at right |
| Promo ticker | 40px, black bg, white 14px, rotating messages with ‹ › arrows: "Free Shipping on all orders", "Shop online, collect in-store!" |
| Desktop header | 80px; left links (M Blog, Book An Eye Test, Find a Store, Virtual Try-On); centred logo (312×65 SVG rendered ~160px); right: search, "Reorder Contact Lenses" black pill, account, favourites, cart (bag with "M") |
| Main nav | 60px, centred, 8 items: NEW IN, SALE (red), SUNGLASSES, EYEGLASSES, CONTACT LENSES, AI GLASSES, ACCESSORIES, BRANDS. Active item has 2px black underline |
| Mega menu | Hover-open full-width white panel. 4 link columns (title Bukra 16px + 13px links) + a 1:1 promo image card with caption + "Shop now" at right |
| Mobile header | 54px: hamburger, search | logo | favourites, cart. Nav becomes a horizontally scrolling 60px strip |
| Login drawer | Right offcanvas, 430px. Tabs "Login / Register", social buttons (Google, Apple), E-mail / Mobile number toggle, email + password with eye toggle, Remember me, Forgot your password?, black Login pill |
| Country/Language modal | On first visit: split modal — lifestyle image left, logo + "Select your Preferred Language & Location", country select (UAE flag), language select, black "Shop Now" |
| Filter drawer (PLP) | Left offcanvas: vertical tab list (Price, Lens Color, Material, Category, Gender, Fit, Shape, Frame Type, Lens Features, Features) + panel; range slider for price; footer "Reset All Filters" (outline pill) + "See N Items" (black pill) |
| USP strip | "Start Enjoying MAGRABi Benefits": 100% Authentic Products · Secure Payment · Extended Warranty · Trusted Since 1927 |
| Footer | Newsletter (col-4) + 4 link columns (Top Categories, Top Brands, About MAGRABi, Customer Service); payment methods row; © line; UAE / English selects. Mobile: accordions |
| Chat launcher | Fixed bottom-right 40px mint tab with "M" |
| Cookie consent | **Not observed** on ae-en during inspection (none rendered). Implemented as a minimal banner flagged as *simulated* |

## 3. Routes [V]
| Template | Example live path | Replica path |
|---|---|---|
| Home | `/ae-en/` | `/` |
| Category landing | `/ae-en/sunglasses`, `/eyeglasses`, `/contact-lenses`, `/accessories` | `/sunglasses` … |
| PLP | `/ae-en/sunglasses/all-c-1686`, `/sunglasses/men-c-1456` | `/c/[slug]` |
| Brands index | `/ae-en/brands` | `/brands` |
| Brand page | `/ae-en/brands/ray-ban` | `/brands/[slug]` |
| PDP | `/ae-en/sunglasses/<slug>/<variant>-p-<sku>` | `/p/[sku]` |
| Lens configurator | Full-screen modal from eyeglasses PDP | Modal in `/p/[sku]` |
| Cart | `/ae-en/cart` | `/cart` |
| Checkout | [I] behind cart | `/checkout` |
| Favourites | `/ae-en/favorites` | `/favorites` |
| Account | `/ae-en/my-account/*` [I – login required] | `/my-account/*` |
| Find store | `/ae-en/find-store` | `/find-store` |
| Book eye test | `/ae-en/book-eyetest/type` (stepper: Test Type → Store → Date & Time → My Info) | `/book-eyetest` |
| Blog | `/ae-en/blogs` | `/blogs`, `/blogs/[slug]` |
| FAQs | `/ae-en/faqs` (accordion, Expand All) | `/faqs` |
| Static | `/our-story`, `/privacy-policy`, `/terms-and-conditions`, `/shipping-and-delivery`, `/returns-and-refunds`, `/payment-methods`, `/customer-service`, `/contact-us`, `/static/click-and-collect` | `/[static]` |
| VTO | `/ae-en/vto` | not replicated (camera/3D vendor) |

## 4. Page notes

### Home [V]
1. Hero carousel 680px high, full-bleed, ‹ › side arrows; each slide has a bottom-left "product pill" (circle thumbnails + name + "Shop now").
2. "End-of-Year Specials" product carousel.
3. "Popular Picks" product carousel.
4. Full-width promo banner (684px).
5. "Curated Golden Silhouettes" carousel.
6. Two-up promo banners ("Shop Sunglasses" / "Shop Eyeglasses").
7. Grid element: 1 large lifestyle + 3 product tiles + "Shop Now".
8. "Sunny Styles for Kids" carousel.
9. "Top Brands" logo carousel (140px).
10. "Our Stores" block: image + "Loving our website? You should see our stores too!" + "Find a Store" / "Book an Eye Test".
11. USP strip, footer.

### Product card [V]
Image box (#fafafa) with top-left badge, top-right heart (28px white circle), bottom-left "Try Them On" pill, bottom-right "+" quick add; hover swaps to image `_1`. Below: brand, name, price line (old / new / -x%), colour dots + "N Colors" link.

### PLP [V]
Breadcrumb → centred H1 → grey SEO intro with "Read More" → sticky filter bar ("All Filters", Brands, Frame Color, Price, Sort By: Popular dropdowns; "1239 Products" right) → 4-col grid → pagination/load more [I].

### PDP — sunglasses [V]
Breadcrumb; thumbnails column; horizontally scrolling large images with "Try Them On" pill; info: brand, title, attribute links (Acetate - Square), price block + "(Incl VAT)", Tabby instalment line, "Click & Collect" chip, "N Colors: <name>" variant tiles (+N overflow), "Select Fit" (Narrow 55mm and below / Standard …), "Size Guide", Add to Cart pill + favourite + share, perks (Free shipping, Gift wrapping), "Need Help?" WhatsApp line; info tabs (Editor's Note, Product Details, Size & Fit, Shipping & Returns, Gift & Packaging) as pills.

### PDP — eyeglasses [V]
Same, with "excl.lenses" after price, "Customized Eyeglasses Cannot Be Exchanged Or Returned." chip, "Don't know your prescription? Book an Eye Test", CTA **"Select Lenses and Purchase"** → configurator.

### Lens configurator [V]
Full-screen: header with logo, 3-step progress (Lens Type → Lens → Review), WhatsApp help pill, ✕. Left: frame image + running summary (Model, Lens Type, Lens, Total, Include VAT). Right:
- Step 1 Lens Type cards: Single Vision Lenses (from 661.50), Computer Lenses (from 819.00), Frame Only.
- Step 2 Lens (Powered by …): Economical (Recommended, 661.50), Computer (819.00) with feature bullets and Read More.
- Step 3 Review: "Take or Upload Prescription Photo" / "Send it later" → "Add to cart and exit lens configurator" (disabled until a choice).

### PDP — contact lenses [V]
"From" price, "Non-Returnable & Non-Exchangeable" chip, Pack Size radios (30/90), "Enter Your Prescription": Sphere (Power) select, No. of Boxes stepper, "N Lenses/Box", "I need two different powers" toggle (adds left/right eye rows), Add to Cart.

### Cart [V – empty state]
"Your Cart is Empty!" / "Start shopping and fill your cart with your favorite items." / "Continue Shopping". Populated cart and checkout are **[I]** (not exercised: no real orders were placed).

### Find a Store [V]
Left 420px panel: "Find Us", search input "Enter city, country or location", "Use my location", "22 stores found", store cards (name, address, contact, closes/opens at, Open Now/Closed, "Get Directions"); right: map.

### Book an Eye Test [V – step 1]
Standalone header (logo, title, 4-step progress, ✕). Step 1 list: General Eye Examination; Contact Lens Consultation and Fitting; Eye Wellness Assessment (paid); Driving License Eye Test (RTA) (paid). Later steps **[I]**.

### FAQs [V]
Large title, "Expand All", accordion groups: Ordering, Return and Cancellation, Prescriptions, Shipping and Delivery, Warranty, Virtual Try-On, How to Book an Eye Test Online?, What is Click & Collect?, General, About Meta Smart Glasses, Eye Wellness Test.

## 5. Responsive [V at 1440 & 393]
- ≥1200 (xl): desktop header + horizontal nav with mega menu.
- <1200: mobile header (54px) + horizontally scrollable nav strip; mega menu replaced by hamburger drawer.
- Home carousels: 2 cards visible on mobile (192px wide incl. 16px gutters).
- PLP: 2 columns on mobile.
- Footer: link columns become accordions on mobile.
- 768/1024/1280/1920 breakpoints follow Bootstrap 5 (sm 576, md 768, lg 992, xl 1200, xxl 1400) — **[I]** not individually screenshotted.

## 6. Assets
- Logo: `cdn.sanity.io/.../39805c90283f0ad6f91bffebc3b3d4088fca0f0b-312x65.svg`
- Product images: `mcdn.magrabi.com/image/upload/c_limit,w_<w>/f_webp/q_auto/v1/p/prod/i/<sku>/product_image/en_US/magrabi_ecommerce/<sku>_<n>.jpg`
- Editorial: `cdn.sanity.io/images/miyrzh5r/magrabi-prod/...`

The replica **references these remote URLs** (it does not copy them into the repo). All are centralised in `src/data/*` so they can be swapped for local or licensed files.
