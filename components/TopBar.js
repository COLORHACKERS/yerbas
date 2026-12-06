'use client';
import Link from 'next/link';
import Logo from './Logo';
import { Burger } from './icons';
import { useShop } from './Providers';

/** variant "home": light text over the garden photo. variant "inner": sticky cream header with the logo. */
export default function TopBar({ variant = 'inner' }) {
  const { count, setNavOpen, setCartOpen } = useShop();
  if (variant === 'home') {
    return (
      <div className="yb-topbar yb-fade" style={{ animationDelay: '.4s' }}>
        <button type="button" className="yb-icon-btn" aria-label="Open menu" onClick={() => setNavOpen(true)}><Burger color="#F4EFE7" /></button>
        <p className="yb-topbar-tagline">ORGANIC <i>HERBAL</i> SELF CARE</p>
        <div className="yb-topbar-right">
          <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open bag, ${count} items`}>BAG ({count})</button>
          <Link href="/?cat=all#shop">SHOP ALL</Link>
        </div>
      </div>
    );
  }
  return (
    <header className="yb-inner-header">
      <button type="button" className="yb-icon-btn" aria-label="Open menu" onClick={() => setNavOpen(true)}><Burger color="#1F2420" /></button>
      <Link href="/" aria-label="yerbas home" className="yb-inner-logo"><Logo color="#1F2420" /></Link>
      <div className="yb-topbar-right">
        <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open bag, ${count} items`}>BAG ({count})</button>
        <Link href="/?cat=all#shop">SHOP ALL</Link>
      </div>
    </header>
  );
}
