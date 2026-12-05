import Link from 'next/link';
import AddToBag from './AddToBag';
import { priceLabel } from '@/lib/format';

export default function ProductCard({ p }) {
  return (
    <article className="yb-card yb-pcard yb-fade">
      <Link href={`/product/${p.id}`} className="yb-pcard-img" style={{ background: p.tint }} aria-label={`View ${p.name}`}>
        <img src={p.image} alt={p.alt} style={{ objectFit: p.fit, mixBlendMode: p.blend }} />
      </Link>
      <div className="yb-row-between yb-baseline"><Link href={`/product/${p.id}`} className="yb-pcard-name">{p.name}</Link><span className="yb-xs">{p.size}</span></div>
      <div className="yb-xs"><b>ORGANIC</b> {p.kind}</div>
      <div className="yb-xs yb-italic yb-pcard-benefits">{p.benefits}</div>
      <Link href={`/product/${p.id}`} className="yb-xs yb-pcard-more">+ details &amp; ingredients</Link>
      <div className="yb-pcard-buy"><span className="yb-xs">{priceLabel(p)}</span><AddToBag product={p} className="yb-btn yb-btn-sm" /></div>
    </article>
  );
}
