import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import { getLibrary } from '@/lib/content';
export const metadata = { title: 'ingredients | yerbas' };
export default function Page() {
  const lib = getLibrary();
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <h1 className="yb-display yb-page-title" style={{ marginBottom: 14 }}>ingredients</h1>
        <p className="yb-center yb-lead">Every botanical in every yerbas formula — whole plants, cold oils, CO2 extracts and essential oils.</p>
        <p className="yb-center yb-xs" style={{ marginBottom: 50 }}>* organic · ** wild-crafted · ^ locally sourced · ~ house dried</p>
        <div className="yb-library">
          {lib.map((b) => <div key={b.common} className="yb-lib-row"><span>{b.common}</span><i>{b.latin}</i><small>in: {b.where}</small></div>)}
        </div>
      </section><Footer /></main>
  );
}
