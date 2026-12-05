'use client';
import { useEffect, useState } from 'react';
import { Close } from './icons';

export default function Gallery({ images }) {
  const [lb, setLb] = useState(-1);
  const n = images.length;
  useEffect(() => {
    if (lb < 0) return;
    const onKey = (e) => { if (e.key === 'Escape') setLb(-1); if (e.key === 'ArrowRight') setLb((x) => (x + 1) % n); if (e.key === 'ArrowLeft') setLb((x) => (x + n - 1) % n); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [lb, n]);
  return (
    <>
      <div className="yb-masonry">
        {images.map(([src, alt], i) => (
          <button key={src} type="button" className="yb-card yb-masonry-item" onClick={() => setLb(i)} aria-label={`Enlarge: ${alt}`}><img src={src} alt={alt} /></button>
        ))}
      </div>
      {lb >= 0 && (
        <div className="yb-lightbox yb-fade" role="dialog" aria-label="Image viewer">
          <button type="button" className="yb-lb-close" onClick={() => setLb(-1)} aria-label="Close image"><Close color="#F4EFE7" size={26} /></button>
          <button type="button" className="yb-lb-nav left" onClick={() => setLb((lb + n - 1) % n)} aria-label="Previous image">&lt;</button>
          <figure><img src={images[lb][0]} alt={images[lb][1]} /><figcaption>{lb + 1} / {n}</figcaption></figure>
          <button type="button" className="yb-lb-nav right" onClick={() => setLb((lb + 1) % n)} aria-label="Next image">&gt;</button>
        </div>
      )}
    </>
  );
}
