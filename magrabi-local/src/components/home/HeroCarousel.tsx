'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { HERO_SLIDES } from '@/data/assets';

/** 680px full-bleed hero with side arrows and bottom-left "product pill" (live .hero-banner). */
export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = HERO_SLIDES.length;
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section className="hero-banner" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div className="hero-banner__track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {HERO_SLIDES.map((s, k) => (
          <div key={k} className="hero-banner__slide" aria-hidden={k !== i}>
            <Link href={s.href} tabIndex={k === i ? 0 : -1}>
              <picture>
                <source media="(max-width: 767.98px)" srcSet={s.mobile} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="Hero Banner" />
              </picture>
            </Link>
            {s.pill && (
              <Link href={s.pill.href} className="hero-pill" tabIndex={k === i ? 0 : -1}>
                <span className="hero-pill__thumbs">
                  {s.pill.thumbs.map((t) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={t} src={t} alt="" />
                  ))}
                </span>
                <span className="hero-pill__text">
                  <b>{s.pill.title}</b>
                  <u>Shop now</u>
                </span>
              </Link>
            )}
          </div>
        ))}
      </div>
      <button className="hero-banner__arrow hero-banner__arrow--prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide">
        <Icon name="chevron-left" size={14} stroke={2} />
      </button>
      <button className="hero-banner__arrow hero-banner__arrow--next" onClick={() => setI((i + 1) % n)} aria-label="Next slide">
        <Icon name="chevron-right" size={14} stroke={2} />
      </button>
    </section>
  );
}
