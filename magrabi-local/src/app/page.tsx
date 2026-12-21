import Link from 'next/link';
import { HeroCarousel } from '@/components/home/HeroCarousel';
import { ProductCarousel } from '@/components/product/ProductCarousel';
import { BRAND_LOGOS, PROMO_BANNERS, productImage } from '@/data/assets';
import { HOME_RAILS, KIDS_GRID } from '@/data/products';

/** Homepage — section order verified on the live ae-en homepage (18 Dec 2026). */
export default function HomePage() {
  return (
    <div className="home-panel">
      <h1 className="visually-hidden">Magrabi</h1>
      <HeroCarousel />

      <ProductCarousel title="End-of-Year Specials" skus={HOME_RAILS.specials} />
      <ProductCarousel title="Popular Picks" skus={HOME_RAILS.popular} />

      <section className="promotional-banner-panel">
        <Link href={PROMO_BANNERS.miuMiu.href} className="promo-banner promo-banner--full">
          <picture>
            <source media="(max-width: 767.98px)" srcSet={PROMO_BANNERS.miuMiu.mobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PROMO_BANNERS.miuMiu.image} alt="MIU MIU" loading="lazy" />
          </picture>
        </Link>
      </section>

      <ProductCarousel title="Curated Golden Silhouettes" skus={HOME_RAILS.golden} />

      <section className="promotional-banner-panel promo-two-up">
        {[PROMO_BANNERS.tomFordSun, PROMO_BANNERS.tomFordEye].map((b) => (
          <Link key={b.label} href={b.href} className="promo-banner">
            <picture>
              <source media="(max-width: 767.98px)" srcSet={b.mobile} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.image} alt={b.label} loading="lazy" />
            </picture>
            <span className="promo-banner__label">{b.label}</span>
          </Link>
        ))}
      </section>

      <section className="grid-elements-panel">
        <Link href={PROMO_BANNERS.kidsGrid.href} className="grid-elements-panel__hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PROMO_BANNERS.kidsGrid.image} alt="Ray-Ban Junior" loading="lazy" />
        </Link>
        <div className="grid-elements-panel__products">
          {KIDS_GRID.map((sku) => (
            <Link key={sku} href={`/p/${sku}`} className="grid-elements-panel__tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={productImage(sku, 0, 360)} alt="" loading="lazy" />
            </Link>
          ))}
          <Link href={PROMO_BANNERS.kidsGrid.href} className="grid-elements-panel__tile grid-elements-panel__cta">
            <span className="btn btn-primary">Shop Now</span>
          </Link>
        </div>
      </section>

      <ProductCarousel title="Sunny Styles for Kids" skus={HOME_RAILS.kids} />

      <section className="brands-panel">
        <h2 className="section-title">Top Brands</h2>
        <div className="brands-panel__track">
          {Object.entries(BRAND_LOGOS).map(([slug, src]) => (
            <Link key={slug} href={`/brands/${slug}`} className="brands-panel__logo" aria-label={slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={slug} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>

      <section className="blog-store">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PROMO_BANNERS.stores.image} alt="MAGRABi store" loading="lazy" />
        <div className="blog-store__card">
          <h2>Our Stores</h2>
          <p>Loving our website? You should see our stores too!</p>
          <div className="blog-store__actions">
            <Link href="/find-store" className="btn btn-primary">Find a Store</Link>
            <Link href="/book-eyetest" className="btn btn-outline">Book an Eye Test</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
