'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { resize } from '@/data/assets';
import type { Product } from '@/data/types';

/** Live PDP gallery: 88×106 thumbnails column + horizontally scrolling 596×718 images; click opens zoom viewer. */
export function Gallery({ product }: { product: Product }) {
  const [broken, setBroken] = useState<Set<number>>(new Set());
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const images = product.images.map((src, i) => ({ src, i })).filter((x) => !broken.has(x.i));
  const markBroken = (i: number) => setBroken((s) => new Set(s).add(i));

  const goTo = (n: number) => {
    setActive(n);
    const el = track.current?.children[n] as HTMLElement | undefined;
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div className="gallery">
      <div className="gallery__thumbs">
        {images.map((im, n) => (
          <button key={im.i} className={`gallery__thumb ${n === active ? 'is-active' : ''}`} onClick={() => goTo(n)} aria-label={`Image ${n + 1}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={resize(im.src, 256)} alt="" onError={() => markBroken(im.i)} />
          </button>
        ))}
      </div>
      <div
        className="gallery__track"
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth || 1;
          setActive(Math.round(el.scrollLeft / w));
        }}
      >
        {images.map((im, n) => (
          <button key={im.i} className="gallery__slide" onClick={() => setZoom(n)} aria-label="Zoom image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={resize(im.src, 1200)} alt={`Shop ${product.brand} ${product.name} in ${product.colorName} online.`} onError={() => markBroken(im.i)} />
            {n === 0 && product.tryOn && <span className="btn-light btn-try lg">Try Them On</span>}
          </button>
        ))}
      </div>
      <div className="gallery__dots">
        {images.map((im, n) => (
          <span key={im.i} className={n === active ? 'is-active' : ''} />
        ))}
      </div>
      {zoom !== null && images[zoom] && <ZoomViewer images={images.map((x) => x.src)} start={zoom} onClose={() => setZoom(null)} />}
    </div>
  );
}

function ZoomViewer({ images, start, onClose }: { images: string[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const [scale, setScale] = useState(1);
  const [origin, setOrigin] = useState('50% 50%');
  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div className="zoom" role="dialog" aria-modal="true" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <button className="icon-btn zoom__close" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
      <button className="zoom__nav zoom__nav--prev" onClick={() => { setI((i - 1 + images.length) % images.length); setScale(1); }} aria-label="Previous"><Icon name="chevron-left" /></button>
      <div className={`zoom__stage ${scale > 1 ? 'is-zoomed' : ''}`} onMouseMove={move} onClick={() => setScale((s) => (s > 1 ? 1 : 2.2))}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={resize(images[i], 2000)} alt="" style={{ transform: `scale(${scale})`, transformOrigin: origin }} />
      </div>
      <button className="zoom__nav zoom__nav--next" onClick={() => { setI((i + 1) % images.length); setScale(1); }} aria-label="Next"><Icon name="chevron-right" /></button>
      <div className="zoom__count">{i + 1} / {images.length}</div>
    </div>
  );
}
