import Link from 'next/link';
export const dynamicParams = false;
import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import { getPosts, getPost, getProduct } from '@/lib/content';
export function generateStaticParams() { return getPosts().map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const p = getPost(slug); return p ? { title: `${p.title} | yerbas lab`, description: p.excerpt } : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const shop = post.shop ? getProduct(post.shop) : null;
  return (
    <main><TopBar />
      <article className="yb-page yb-fade">
        <div className="yb-article">
          <Link href="/lab" className="yb-back">← lab</Link>
          <p className="yb-label" style={{ marginTop: 30 }}>{post.tag} · {post.date}</p>
          <h1 className="yb-display yb-display-l">{post.title}</h1>
        </div>
        <div className="yb-article-hero"><img src={post.image} alt={post.alt} /></div>
        <div className="yb-article yb-article-body">
          {post.blocks.map((b, i) => b.type === 'list'
            ? <ul key={i} className="yb-article-list">{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
            : <p key={i}>{b.text}</p>)}
          {shop && <Link href={`/product/${shop.id}`} className="yb-btn yb-btn-lg" style={{ alignSelf: 'flex-start' }}>SHOP {shop.name.toUpperCase()}</Link>}
        </div>
      </article><Footer /></main>
  );
}
