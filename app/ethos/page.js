import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/content';
export const metadata = { title: 'ethos | yerbas' };
export default function Page() {
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <h1 className="yb-display yb-page-title" style={{ marginBottom: 14 }}>ethos</h1>
        <p className="yb-center yb-lead" style={{ marginBottom: 70 }}>The marks on every yerbas label, and what they mean.</p>
        <div className="yb-ethos">
          {SITE.ethos.map(([mark, title, body]) => <div key={title}><span className="yb-display">{mark}</span><span className="yb-label">{title}</span><span>{body}</span></div>)}
        </div>
      </section><Footer /></main>
  );
}
