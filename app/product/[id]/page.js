import Link from 'next/link';
export const dynamicParams = false;
import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import AddToBag from '@/components/AddToBag';
import { PRODUCTS, getProduct, priceLabel } from '@/lib/content';

export function generateStaticParams() { return PRODUCTS.map((p) => ({ id: p.id })); }
export async function generateMetadata({ params }) {
  const { id } = await params; const p = getProduct(id);
  return p ? { title: `${p.name} — ${p.kind} | yerbas`, description: p.benefits } : {};
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);
  return (
    <main>
      <TopBar />
      <section className="yb-page yb-fade">
        <Link href="/?cat=all#shop" className="yb-back">← shop all</Link>
        <div className="yb-split">
          <div className="yb-product-img" style={{ background: p.tint }}><img src={p.image} alt={p.alt} style={{ objectFit: p.fit, mixBlendMode: p.blend }} /></div>
          <div className="yb-product-info">
            <div className="yb-small yb-track"><b>ORGANIC</b> {p.kind}</div>
            <h1 className="yb-display yb-display-xl">{p.name}</h1>
            <div className="yb-italic">{p.benefits}</div>
            <div className="yb-buy-row"><span className="yb-price">{priceLabel(p)}</span><span className="yb-small">{p.size}</span><AddToBag product={p} className="yb-btn yb-btn-lg" /></div>
            {p.greatFor && <div><div className="yb-label">GREAT FOR</div><div>{p.greatFor}</div></div>}
            {p.includes && <div><div className="yb-label">THE RITUAL INCLUDES</div><div>{p.includes}</div></div>}
            {p.howToUse && <div><div className="yb-label">HOW TO USE</div><div>{p.howToUse}</div></div>}
            {p.ingredients?.length > 0 && (
              <div>
                <div className="yb-label">INGREDIENTS · {p.ingredients.length} botanicals</div>
                <ul className="yb-ing-list">{p.ingredients.map(([c, l]) => <li key={c + l}><span>{c}</span><i>{l}</i></li>)}</ul>
                <p className="yb-xs">* organic · ** wild-crafted · ^ locally sourced · ~ house dried</p>
              </div>
            )}
          </div>
        </div>
        <div className="yb-related">
          <p className="yb-label">YOU MAY ALSO LIKE</p>
          <div className="yb-grid-related">
            {related.map((r) => (
              <Link key={r.id} href={`/product/${r.id}`} className="yb-card yb-related-item">
                <div style={{ background: r.tint }}><img src={r.image} alt="" style={{ objectFit: r.fit, mixBlendMode: r.blend }} /></div>
                <span className="yb-related-name">{r.name}</span><span className="yb-xs">{r.kind}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
