'use client';
import { useShop } from './Providers';
export default function AddToBag({ product, className = 'yb-btn', label }) {
  const { add } = useShop();
  if (product.comingSoon) return <a className={className} href={`mailto:hi@yerbas.shop?subject=${encodeURIComponent(product.name + ' waitlist')}`}>NOTIFY ME</a>;
  return <button type="button" className={className} onClick={() => add(product.id)}>{label || 'ADD TO BAG'}</button>;
}
