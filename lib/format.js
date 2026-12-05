export function priceLabel(p) {
  if (p.comingSoon) return 'coming soon';
  return typeof p.price === 'number' ? `$${p.price.toFixed(2)}` : '[YOUR PRICE]';
}
