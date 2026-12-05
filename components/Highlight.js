'use client';
import { useState } from 'react';

export default function Highlight({ items }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(items[0].open);
  const go = (n) => { const k = (n + items.length) % items.length; setI(k); setOpen(items[k].open); };
  const h = items[i];
  return (
    <section className="yb-highlight">
      <div className="yb-highlight-img"><img key={h.image} className="yb-fade" src={h.image} alt={h.alt} /></div>
      <div className="yb-highlight-text">
        <div className="yb-row-between yb-highlight-top">
          <p className="yb-label">INGREDIENT HIGHLIGHT</p>
          <div className="yb-pager">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous ingredient">&lt;</button>
            <span>0{i + 1} / 0{items.length}</span>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next ingredient">&gt;</button>
          </div>
        </div>
        <h2 key={h.name} className="yb-display yb-fade">{h.name}</h2>
        <p className="yb-highlight-intro">{h.intro}</p>
        <p className="yb-label yb-found">FOUND IN: {h.foundIn || 'coming soon'}</p>
        <div className="yb-accordion">
          {h.benefits.map(([title, body], k) => (
            <div key={title} className="yb-acc-item">
              <button type="button" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>
                <span>{title}</span><span aria-hidden="true" className="yb-chev" style={{ transform: `rotate(${open === k ? 90 : 0}deg)` }}>&gt;</span>
              </button>
              {open === k && <p className="yb-fade">{body}</p>}
            </div>
          ))}
        </div>
        <div className="yb-hl-tabs">
          {items.map((it, k) => <button key={it.name} type="button" onClick={() => go(k)} className={k === i ? 'on' : ''}>{it.name}</button>)}
        </div>
      </div>
    </section>
  );
}
