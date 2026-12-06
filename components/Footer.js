import Link from 'next/link';
import EmailForm from './EmailForm';

const LINKS = [['shop all', '/?cat=all#shop'], ['ingredients', '/ingredients'], ['about', '/about'], ['ethos', '/ethos'], ['contact', '/contact'], ['shipping & returns', '/shipping'], ['terms of service', '/terms'], ['privacy policy', '/privacy']];

export default function Footer() {
  return (
    <footer className="yb-footer">
      <div className="yb-footer-grid">
        <div className="yb-footer-brand">
          <img src="/images/logo-icon-dark.png" alt="yerbas monogram" width="58" />
          <div><i>YERBAS</i><br />www.yerbas.shop<br />Made in USA<br /><a href="mailto:hi@yerbas.shop">hi@yerbas.shop</a></div>
        </div>
        <nav aria-label="Footer" className="yb-footer-links">
          {LINKS.map(([l, h]) => <Link key={l} href={h} className="yb-m"><span className="yb-p" aria-hidden="true">+</span><span className="yb-t">{l}</span></Link>)}
        </nav>
        <div className="yb-footer-news" id="newsletter">
          <EmailForm label="Sign up for our newsletter to get exclusive beauty content." id="yb-news" />
          <a href="https://www.instagram.com/_yerbas/" target="_blank" rel="noopener noreferrer">@_yerbas</a>
        </div>
      </div>
      <div className="yb-footer-base">
        <span>© {new Date().getFullYear()} yerbas™ · small batch crafted in carlsbad, ca</span>
        <span>These statements have not been evaluated by the FDA. Not intended to diagnose, treat, cure or prevent any disease.</span>
      </div>
    </footer>
  );
}
