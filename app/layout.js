import localFont from 'next/font/local';
import './globals.css';
import Providers from '@/components/Providers';
import SideMenu from '@/components/SideMenu';
import CartDrawer from '@/components/CartDrawer';
import { PRODUCTS, CATEGORIES } from '@/lib/content';

const courier = localFont({
  src: [
    { path: './fonts/courier-prime-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/courier-prime-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/courier-prime-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './fonts/courier-prime-latin-700-italic.woff2', weight: '700', style: 'italic' },
  ],
  variable: '--font-body', display: 'swap',
});
const americana = localFont({ src: './fonts/Americana-Regular.woff2', variable: '--font-display', display: 'swap' });

export const metadata = {
  title: 'yerbas — organic herbal self care',
  description: 'Organic herbal skin care and apothecary. Whole-plant serums and infusions, herbalist formulated and small-batch crafted in Carlsbad, CA.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/images/logo-icon-dark.png' },
  openGraph: { images: ['/images/hero-blooms.jpg'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${courier.variable} ${americana.variable}`}>
      <body>
        <Providers products={PRODUCTS}>
          {children}
          <SideMenu categories={CATEGORIES} />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
