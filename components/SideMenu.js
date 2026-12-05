'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useShop } from './Providers';
import { Close } from './icons';

const PAGES = ['gallery', 'ingredients', 'about', 'ethos', 'contact', 'lab', 'muses'];

export default function SideMenu({ categories }) {
  const { navOpen, setNavOpen } = useShop();
  const [shopOpen, setShopOpen] = useState(true);
  const path = usePathname();
  if (!navOpen) return null;
  const close = () => setNavOpen(false);
  return (
    <div className="yb-overlay">
      <button type="button" className="yb-scrim" aria-label="Close menu" onClick={close} />
      <aside className="yb-side" aria-label="Menu">
        <div className="yb-side-top">
          <button type="button" className="yb-icon-btn" aria-label="Close menu" onClick={close}><Close color="#F4EFE7" size={26} /></button>
          <img src="/images/logo-icon.png" alt="" width="46" />
        </div>
        <nav aria-label="Site menu" className="yb-side-nav">
          <button type="button" className="yb-m yb-side-link yb-up" aria-expanded={shopOpen} onClick={() => setShopOpen(!shopOpen)} style={{ animationDelay: '.1s' }}>
            <span><span className="yb-p" aria-hidden="true">+</span><span className="yb-t">shop all</span></span>
            <span aria-hidden="true" className="yb-chev" style={{ transform: `rotate(${shopOpen ? 90 : 0}deg)` }}>&gt;</span>
          </button>
          {shopOpen && (
            <div className="yb-side-sub yb-fade">
              {['all', ...categories].map((c) => (
                <Link key={c} href={`/?cat=${c}#shop`} onClick={close} className="yb-m yb-side-sublink">
                  <span className="yb-p" aria-hidden="true">+</span><span className="yb-t">{c === 'all' ? 'view all' : c}</span>
                </Link>
              ))}
            </div>
          )}
          {PAGES.map((pg, i) => (
            <Link key={pg} href={`/${pg}`} onClick={close} className="yb-m yb-side-link yb-up" style={{ animationDelay: `${0.18 + i * 0.06}s` }}>
              <span className="yb-p" aria-hidden="true">+</span>
              <span className="yb-t" style={{ fontStyle: path.startsWith(`/${pg}`) ? 'italic' : 'normal' }}>{pg}</span>
            </Link>
          ))}
        </nav>
        <div className="yb-side-foot">hi@yerbas.shop<br />@_yerbas</div>
      </aside>
    </div>
  );
}
