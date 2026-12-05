import Stripe from 'stripe';
import { getProduct } from '@/lib/content';

// Prices always come from content/products.json on the server — never from the browser.
export async function POST(req) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ error: 'Checkout is not set up yet (missing STRIPE_SECRET_KEY).' }, { status: 500 });
  const stripe = new Stripe(key);
  const { items = [] } = await req.json().catch(() => ({}));
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;

  const line_items = [];
  for (const { id, qty } of items) {
    const p = getProduct(id);
    const quantity = Math.max(1, Math.min(20, parseInt(qty, 10) || 1));
    if (!p || p.comingSoon || typeof p.price !== 'number') return Response.json({ error: `${p ? p.name : id} isn't available yet.` }, { status: 400 });
    line_items.push({
      quantity,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(p.price * 100),
        product_data: { name: `yerbas ${p.name}`, description: `${p.kind} · ${p.size}`, images: [new URL(p.image, site).toString()] },
      },
    });
  }
  if (!line_items.length) return Response.json({ error: 'Your bag is empty.' }, { status: 400 });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      shipping_address_collection: { allowed_countries: ['US'] },
      success_url: `${site}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/?cat=all#shop`,
    });
    return Response.json({ url: session.url });
  } catch (e) {
    return Response.json({ error: 'Could not start checkout. Please try again.' }, { status: 500 });
  }
}
