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
  const r = SITE.reviews;
  const Review = ({ q }) => <figure className="yb-review"><blockquote>{q.quote}</blockquote><figcaption>— {q.name}</figcaption></figure>;
  return (
    <main>
      <section className="yb-garden">
        <img className="yb-garden-bg yb-bg" src="/images/garden-hero.jpg" alt="" />
        <div className="yb-garden-tint" aria-hidden="true" />
        <div className="yb-garden-inner">
          <TopBar variant="home" />
          <div className="yb-home-logo"><Logo /></div>
          <p className="yb-tagline yb-up" style={{ animationDelay: '1.8s' }}>ORGANIC <i>HERBAL</i> SELF CARE</p>
          <Suspense fallback={<div className="yb-panel" style={{ minHeight: 600 }} />}>
            <ShopPanel products={PRODUCTS} categories={CATEGORIES} />
          </Suspense>
        </div>
      </section>

      <section className="yb-pad-img">
        <Link href="/?cat=face#shop" className="yb-card yb-feature" aria-label="Shop skin" style={{ aspectRatio: '1410 / 1420' }}>
          <img src="/images/hero-blooms.jpg" alt="Woman with two orange calendula blossoms resting over her eyes" />
          <span className="yb-feature-label">skin</span>
        </Link>
      </section>
      <section className="yb-pad-img yb-pad-bottom">
        <Link href="/?cat=lymph#shop" className="yb-feature yb-feature-pair" aria-label="Shop lymph">
          <div className="yb-card"><img src="/images/lymph-a.jpg" alt="Close-up of a bent arm in soft light" /></div>
          <div className="yb-card"><img src="/images/lymph-b.jpg" alt="Bare shoulder and side in warm light" /></div>
          <span className="yb-feature-label" style={{ bottom: '6%' }}>lymph</span>
        </Link>
      </section>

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

      <Highlight items={highlights} />
      <Footer />
    </main>
  );
}
