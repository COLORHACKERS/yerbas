import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/content';
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(SITE.policies).map((policy) => ({ policy })); }
export async function generateMetadata({ params }) { const { policy } = await params; return { title: `${SITE.policies[policy]?.title || ''} | yerbas` }; }
export default async function Page({ params }) {
  const { policy } = await params;
  const p = SITE.policies[policy];
  if (!p) notFound();
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <div className="yb-article yb-stack">
          <h1 className="yb-display yb-display-l">{p.title}</h1>
          {p.sections.map(([h, body]) => <div key={h} className="yb-rule-top"><h2 className="yb-label">{h}</h2><p>{body}</p></div>)}
        </div>
      </section><Footer /></main>
  );
}
