'use client';
import { useState } from 'react';
import { useShop } from './Providers';
import { Close } from './icons';

const money = (n) => `$${n.toFixed(2)}`;

export default function CartDrawer() {
  const { cartOpen, setCartOpen, lines, count, priced, total, inc, dec } = useShop();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (!cartOpen) return null;

  async function checkout() {
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, qty: l.qty })) }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setError(data.error || 'Checkout is not available yet.');
    } catch { setError('Checkout is not available yet.'); }
    setBusy(false);
  }

  return (
    <div className="yb-overlay yb-overlay-right">
      <button type="button" className="yb-scrim" aria-label="Close bag" onClick={() => setCartOpen(false)} />
      <aside className="yb-bag yb-fade" aria-label="Your bag">
        <div className="yb-bag-head">
          <span>your bag</span>
          <button type="button" className="yb-icon-btn" aria-label="Close bag" onClick={() => setCartOpen(false)}><Close color="#1F2420" size={18} /></button>
        </div>
        <div className="yb-bag-body">
          {count === 0 && <p className="yb-italic">nothing steeping yet.</p>}
          {lines.map((l) => (
            <div key={l.id} className="yb-bag-line">
              <div className="yb-bag-thumb" style={{ background: l.tint }}><img src={l.image} alt="" /></div>
              <div className="yb-bag-info"><span>{l.name}</span><small>{typeof l.price === 'number' ? money(l.price * l.qty) : '[YOUR PRICE]'}</small></div>
              <div className="yb-qty">
                <button type="button" onClick={() => dec(l.id)} aria-label={`Remove one ${l.name}`}>−</button>
                <span>{l.qty}</span>
                <button type="button" onClick={() => inc(l.id)} aria-label={`Add one ${l.name}`}>+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="yb-bag-foot">
          <div className="yb-row-between"><span>SUBTOTAL</span><span>{count === 0 ? '$0.00' : priced ? money(total) : '[YOUR PRICE]'}</span></div>
          <small>Shipping and taxes calculated at checkout.</small>
          {error && <small role="alert">{error}</small>}
          <button type="button" className="yb-btn yb-btn-solid" disabled={busy || count === 0 || !priced} onClick={checkout}>{busy ? 'ONE MOMENT…' : 'CHECKOUT'}</button>
        </div>
      </aside>
    </div>
  );
}
