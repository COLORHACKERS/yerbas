import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import ClearCart from './ClearCart';
export const metadata = { title: 'thank you | yerbas' };
export default function Page() {
  return (
    <main><TopBar /><ClearCart />
      <section className="yb-page yb-fade yb-center" style={{ minHeight: 480 }}>
        <h1 className="yb-display yb-page-title">thank you</h1>
        <p className="yb-lead">Your order is steeping. A receipt is on its way to your inbox.</p>
        <Link href="/" className="yb-btn yb-btn-lg" style={{ display: 'inline-block', marginTop: 30 }}>BACK TO THE GARDEN</Link>
      </section><Footer /></main>
  );
}
