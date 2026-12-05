import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
export const metadata = { title: 'about | yerbas' };
export default function Page() {
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <div className="yb-split yb-center-items">
          <img className="yb-split-img" src="/images/embrace.jpg" alt="Two women embracing, arms raised" style={{ aspectRatio: '859 / 1200' }} />
          <div className="yb-stack">
            <p className="yb-label">ABOUT</p>
            <h1 className="yb-display yb-display-l">yerbas stands for our roots.</h1>
            <p>The first brand of <i>yerbas &amp; tierra</i> — herbs and earth. Herbal care and apothecary, established in 2022 in Southern California.</p>
            <p>Every formula is herbalist formulated and small-batch crafted in Carlsbad: whole plants steeped in organic oils, finished with CO2 extracts and essential oils.</p>
            <div className="yb-rule-top">Natalie Parlett<br />co-founder · FNTP + Nutrition</div>
          </div>
        </div>
      </section><Footer /></main>
  );
}
