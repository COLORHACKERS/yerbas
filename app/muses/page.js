import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/content';
export const metadata = { title: 'muses | yerbas' };
export default function Page() {
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <h1 className="yb-display yb-page-title" style={{ marginBottom: 14 }}>muses</h1>
        <p className="yb-center yb-lead" style={{ marginBottom: 50 }}>[MUSES — who are they? a line about the people who inspire yerbas.]</p>
        <div className="yb-muses">
          {SITE.muses.map(([src, name], i) => <figure key={i} className="yb-card"><div><img src={src} alt="" /></div><figcaption>{name}</figcaption></figure>)}
        </div>
      </section><Footer /></main>
  );
}
