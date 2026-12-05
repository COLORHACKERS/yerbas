import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import { SITE } from '@/lib/content';
export const metadata = { title: 'gallery | yerbas' };
export default function Page() {
  return <main><TopBar /><section className="yb-page yb-fade"><h1 className="yb-display yb-page-title">gallery</h1><Gallery images={SITE.gallery} /></section><Footer /></main>;
}
