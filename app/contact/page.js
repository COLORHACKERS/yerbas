import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
export const metadata = { title: 'contact | yerbas' };
export default function Page() {
  return (
    <main><TopBar />
      <section className="yb-page yb-fade">
        <div className="yb-split yb-narrow">
          <div className="yb-stack">
            <h1 className="yb-display yb-display-xl">contact</h1>
            <p>Questions about a formula, wholesale or an order — write to us.</p>
            <div style={{ lineHeight: 1.9 }}><a href="mailto:hi@yerbas.shop">hi@yerbas.shop</a><br />@_yerbas<br />Carlsbad, CA 92010</div>
          </div>
          <ContactForm />
        </div>
      </section><Footer /></main>
  );
}
