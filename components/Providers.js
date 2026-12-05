'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const Ctx = createContext(null);
export const useShop = () => useContext(Ctx);

export default function Providers({ products, children }) {
  const [cart, setCart] = useState({});
  const [navOpen, setNavOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => { try { setCart(JSON.parse(localStorage.getItem('yb-cart') || '{}')); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem('yb-cart', JSON.stringify(cart)); } catch {} }, [cart]);

  const value = useMemo(() => {
    const bump = (id, d) => setCart((c) => { const n = { ...c }; const q = (n[id] || 0) + d; if (q <= 0) delete n[id]; else n[id] = q; return n; });
    const lines = products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
    const count = lines.reduce((a, l) => a + l.qty, 0);
    const priced = lines.every((l) => typeof l.price === 'number');
    const total = lines.reduce((a, l) => a + (l.price || 0) * l.qty, 0);
    return {
      cart, lines, count, priced, total,
      add: (id) => { bump(id, 1); setCartOpen(true); },
      inc: (id) => bump(id, 1), dec: (id) => bump(id, -1), clear: () => setCart({}),
      navOpen, setNavOpen, cartOpen, setCartOpen,
    };
  }, [cart, navOpen, cartOpen, products]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
