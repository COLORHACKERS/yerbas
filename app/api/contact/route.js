// Contact form messages land here.
// TODO: send them to hi@yerbas.shop with an email service such as Resend (resend.com), using an API key env var.
export async function POST(req) {
  const { name, email, message } = await req.json().catch(() => ({}));
  if (!name || !email || !message) return Response.json({ ok: false }, { status: 400 });
  console.log('[contact]', name, email, message.slice(0, 200));
  return Response.json({ ok: true });
}
