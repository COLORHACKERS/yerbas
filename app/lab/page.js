import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import { getPosts } from '@/lib/content';
export const metadata = { title: 'lab | yerbas' };
export default function Page() {
  const [first, ...rest] = getPosts();
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <h1 className="yb-display yb-page-title" style={{ marginBottom: 14 }}>lab</h1>
        <p className="yb-center yb-lead" style={{ marginBottom: 60 }}>notes from the drying room — formulas, seasons and the plants behind them.</p>
        {first && (
          <Link href={`/lab/${first.slug}`} className="yb-card yb-featured-post">
            <div className="yb-featured-img"><img src={first.image} alt={first.alt} /></div>
            <div className="yb-stack">
              <span className="yb-label">{first.tag} · {first.date}</span>
              <span className="yb-display yb-display-m">{first.title}</span>
              <span>{first.excerpt}</span>
              <span className="yb-underline">read the note</span>
            </div>
          </Link>
        )}
        <div className="yb-posts">
          {rest.map((p) => (
            <Link key={p.slug} href={`/lab/${p.slug}`} className="yb-card yb-post-card">
              <div><img src={p.image} alt={p.alt} /></div>
              <span className="yb-label">{p.tag} · {p.date}</span>
              <span className="yb-display yb-post-title">{p.title}</span>
              <span className="yb-small">{p.excerpt}</span>
            </Link>
          ))}
        </div>
      </section><Footer /></main>
  );
}
