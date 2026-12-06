'use client';
import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from './ProductCard';
import EmailForm from './EmailForm';

export default function ShopPanel({ products, categories }) {
  const params = useSearchParams();
  const router = useRouter();
  const [cat, setCat] = useState(params.get('cat') || 'all');
  useEffect(() => { setCat(params.get('cat') || 'all'); }, [params]);
  const pick = (c) => { setCat(c); router.replace(`/?cat=${c}`, { scroll: false }); };
  const items = products.filter((p) => cat === 'all' || (p.categories || []).includes(cat));
  const heading = cat === 'all' ? 'shop all' : cat;
  return (
    <div id="shop" className="yb-panel yb-up" style={{ animationDelay: '2.4s' }}>
      <h2 className="yb-panel-title">ORGANIC <i>HERBAL</i> SELF CARE</h2>
      <div role="tablist" aria-label="Categories" className="yb-tabs">
        {['all', ...categories].map((c) => (
          <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => pick(c)} className={`yb-tab ${cat === c ? 'on' : ''}`}>{c === 'all' ? 'shop all' : c}</button>
        ))}
      </div>
      {items.length > 0 ? (
        <div className="yb-grid-products">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="yb-fade yb-empty">
          <p className="yb-empty-title"><i>{heading}</i> is still steeping.</p>
          <p className="yb-small">New herbal formulas for this ritual are on the way. Join the {heading} waitlist and we&apos;ll write the moment they&apos;re ready.</p>
          <EmailForm key={cat} label={`Email for the ${heading} waitlist`} hideLabel button="join waitlist" list={`waitlist-${cat}`} id="yb-wl" done={`+ you're on the ${heading} waitlist.`} />
        </div>
      )}
    </div>
  );
}
