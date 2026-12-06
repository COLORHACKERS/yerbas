import Link from 'next/link';
import { Suspense } from 'react';
import TopBar from '@/components/TopBar';
import Logo from '@/components/Logo';
import ShopPanel from '@/components/ShopPanel';
import Highlight from '@/components/Highlight';
import Footer from '@/components/Footer';
import { PRODUCTS, CATEGORIES, HIGHLIGHTS, SITE, foundIn } from '@/lib/content';

export default function Home() {
  const highlights = HIGHLIGHTS.map((h) => ({ ...h, foundIn: foundIn(h.key).join(' · ') }));
  const { hero, tiles, reviews: r } = SITE;
  const Review = ({ q }) => <figure className="yb-review"><blockquote>{q.quote}</blockquote><figcaption>— {q.name}</figcaption></figure>;
  return (
    <main>
      <section className="yb-garden">
        <img className="yb-garden-bg yb-bg" src="/images/garden-hero.jpg" alt="" />
        <div className="yb-garden-tint" aria-hidden="true" />
        <div className="yb-garden-inner">
          <TopBar variant="home" />
          <div className="yb-home-logo"><Logo /></div>

          <div className="yb-hero-copy">
            <h1 className="yb-display yb-hero-title yb-up" style={{ animationDelay: '1.7s' }}>{hero.headline}</h1>
            <p className="yb-hero-intro yb-up" style={{ animationDelay: '1.9s' }}>{hero.intro}</p>
            <a href="#newsletter" className="yb-btn-hero yb-up" style={{ animationDelay: '2.1s' }}>{hero.bundleLabel}</a>
            <p className="yb-hero-note yb-up" style={{ animationDelay: '2.2s' }}>{hero.bundleNote}</p>
          </div>

          <nav aria-label="Shop by ritual" className="yb-tiles">
            {tiles.map(([cat, src, alt], i) => (
              <Link key={cat} href={`/?cat=${cat}#shop`} className="yb-card yb-tile yb-up" style={{ animationDelay: `${2.3 + i * 0.08}s` }}>
                <img src={src} alt={alt} />
                <span>{cat}</span>
              </Link>
            ))}
          </nav>

          <Suspense fallback={<div className="yb-panel" style={{ minHeight: 600 }} />}>
            <ShopPanel products={PRODUCTS} categories={CATEGORIES} />
          </Suspense>
        </div>
      </section>

      <Highlight items={highlights} />

      <section className="yb-reviews">
        <p className="yb-reviews-title">WHAT PEOPLE ARE SAYING...</p>
        <div className="yb-reviews-row"><Review q={r[0]} /><Review q={r[1]} /></div>
        <div className="yb-reviews-row center"><Review q={r[2]} /></div>
        <div className="yb-reviews-row"><Review q={r[3]} /><Review q={r[4]} /></div>
      </section>

      <div className="yb-divider" role="separator"><span /><img src="/images/logo-icon-dark.png" alt="" width="34" /><span /></div>

      <section className="yb-follow">
        <div className="yb-row-between yb-follow-head">
          <p className="yb-label">FOLLOW ALONG</p>
          <a href="https://www.instagram.com/_yerbas/" target="_blank" rel="noopener noreferrer" className="yb-m"><span className="yb-p" aria-hidden="true">+</span><span className="yb-t">@_yerbas on instagram</span></a>
        </div>
        <div className="yb-follow-grid">
          {SITE.instagram.map((src) => <a key={src} href="https://www.instagram.com/_yerbas/" target="_blank" rel="noopener noreferrer" className="yb-card" aria-label="yerbas on Instagram"><img src={src} alt="" /></a>)}
        </div>
      </section>

      <Footer />
    </main>
  );
}
